import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { buildApplicantEmail } from './server/emailTemplate.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_ZAPIER_WEBHOOK_URL =
  'https://hooks.zapier.com/hooks/catch/29676781/4rmvg79/';

const ALLOWED_MODES = new Set(['apply', 'tour', 'prospectus']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isSafeZapierUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'hooks.zapier.com' &&
      parsed.pathname.startsWith('/hooks/catch/')
    );
  } catch {
    return false;
  }
}

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/admissions', async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const mode = typeof body.mode === 'string' ? body.mode.trim() : '';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const programId = typeof body.programId === 'string' ? body.programId.trim() : '';
    const programCode =
      typeof body.programCode === 'string' ? body.programCode.trim() : '';
    const programTitle =
      typeof body.programTitle === 'string' ? body.programTitle.trim() : '';
    const intakeTerm =
      typeof body.intakeTerm === 'string' ? body.intakeTerm.trim() : '';
    const aidRequested = Boolean(body.aidRequested);
    const tourDate = typeof body.tourDate === 'string' ? body.tourDate.trim() : '';
    const statement =
      typeof body.statement === 'string' ? body.statement.trim() : '';

    if (!ALLOWED_MODES.has(mode)) {
      res.status(400).json({ error: 'Invalid submission mode.' });
      return;
    }
    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ error: 'Please provide your full legal name.' });
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 20 || phone.length > 40) {
      res.status(400).json({ error: 'Please provide a valid contact phone number.' });
      return;
    }
    if (!programId || !programTitle || programTitle.length > 150) {
      res.status(400).json({ error: 'Please select a valid program of interest.' });
      return;
    }
    if (!intakeTerm || intakeTerm.length > 60) {
      res.status(400).json({ error: 'Please select an intended entry term.' });
      return;
    }
    if (mode === 'tour' && !DATE_REGEX.test(tourDate)) {
      res.status(400).json({ error: 'Please select a valid preferred visit date.' });
      return;
    }
    if (mode === 'apply' && statement.length < 20) {
      res.status(400).json({
        error: 'Please include an academic background note (at least 20 characters).',
      });
      return;
    }
    if (statement.length > 2000) {
      res.status(400).json({
        error: 'Statement must be 2,000 characters or fewer.',
      });
      return;
    }

    const webhookUrl =
      process.env.ZAPIER_WEBHOOK_URL?.trim() || DEFAULT_ZAPIER_WEBHOOK_URL;

    if (!isSafeZapierUrl(webhookUrl)) {
      res.status(500).json({
        error: 'Admissions webhook destination is not validly configured.',
      });
      return;
    }

    const referenceId = `NB-2026-${crypto.randomInt(10000, 99999)}`;
    const submittedAtIso = new Date().toISOString();
    const submittedAtDisplay = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    const appUrl =
      process.env.APP_URL?.trim() || 'https://northbridgeacademy.edu';
    const { subject: emailSubject, html: emailHtml } = buildApplicantEmail({
      referenceId,
      mode: mode as 'apply' | 'tour' | 'prospectus',
      fullName,
      programTitle,
      intakeTerm,
      submittedAt: submittedAtDisplay,
      tourDate: mode === 'tour' ? tourDate : undefined,
      portalUrl: `${appUrl.replace(/\/$/, '')}/#admissions`,
    });

    const zapierPayload = {
      referenceId,
      mode,
      fullName,
      email,
      phone,
      programId,
      programCode,
      programTitle,
      intakeTerm,
      aidRequested: mode === 'apply' ? aidRequested : false,
      tourDate: mode === 'tour' ? tourDate : null,
      statement,
      emailSubject,
      emailHtml,
      source: 'Northbridge Academy Admissions Portal',
      submittedAt: submittedAtIso,
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const zapierResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(zapierPayload),
        signal: controller.signal,
      });

      if (!zapierResponse.ok) {
        res.status(502).json({
          error:
            'Unable to reach the admissions intake service right now. Please try again.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        referenceId,
        submittedAt: submittedAtDisplay,
      });
    } catch {
      res.status(502).json({
        error:
          'Network timeout while sending your submission. Please try again in a moment.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  return app;
}

const PORT = Number(process.env.PORT) || 3000;

createApp()
  .then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Northbridge Academy server listening on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });

export interface ApplicantEmailParams {
  referenceId: string;
  mode: 'apply' | 'tour' | 'prospectus';
  fullName: string;
  programTitle: string;
  intakeTerm: string;
  submittedAt: string;
  tourDate?: string;
  portalUrl: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHttpUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Fallback below
  }
  return 'https://northbridgeacademy.pk';
}

export function buildApplicantEmail(params: ApplicantEmailParams): {
  subject: string;
  html: string;
} {
  const safeRef = escapeHtml(params.referenceId);
  const safeName = escapeHtml(params.fullName);
  const safeProgram = escapeHtml(params.programTitle);
  const safeIntake = escapeHtml(params.intakeTerm);
  const safeDate = escapeHtml(params.submittedAt);
  const safeTourDate = params.tourDate ? escapeHtml(params.tourDate) : '';
  const safePortalUrl = escapeHtml(sanitizeHttpUrl(params.portalUrl));

  let subject = `Admission Inquiry Received (${params.referenceId}) — Northbridge Academy, Lahore`;
  let headline = `We have received your application, ${safeName}.`;
  let introParagraph = `Thank you for applying to <strong>${safeProgram}</strong> at Northbridge Academy, Baghbanpura Bazaar, Lahore. Your form has been logged with our Admissions Desk for BISE Lahore batch placement.`;

  if (params.mode === 'tour') {
    subject = `Campus Visit Confirmed (${params.referenceId}) — Northbridge Academy, Lahore`;
    headline = `Your campus visit is logged, ${safeName}.`;
    introParagraph = `Thank you for booking a visit to our Baghbanpura Bazaar campus${
      safeTourDate ? ` for <strong>${safeTourDate}</strong>` : ''
    } regarding <strong>${safeProgram}</strong>. Our office will confirm your classroom tour time shortly.`;
  } else if (params.mode === 'prospectus') {
    subject = `Fee & Program Details (${params.referenceId}) — Northbridge Academy, Lahore`;
    headline = `Your fee details are on the way, ${safeName}.`;
    introParagraph = `Thank you for requesting the 2026–2027 BISE Lahore fee and subject breakdown for <strong>${safeProgram}</strong>. Our admissions coordinator will reach out with batch timings and merit concession details.`;
  }

  const html = `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>${escapeHtml(subject)}</title>
    <style>
      @media only screen and (max-width: 620px) {
        .email-container { width: 100% !important; }
        .mobile-padding { padding-left: 20px !important; padding-right: 20px !important; }
        .stack-column { display: block !important; width: 100% !important; padding-bottom: 12px !important; }
      }
    </style>
  </head>
  <body style="margin: 0; padding: 0; background-color: #FAF9F6; color: #141413; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
    <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all; font-size: 1px; line-height: 1px; color: #FAF9F6;">
      Northbridge Academy (Baghbanpura Bazaar, Lahore) — Reference ${safeRef} for ${safeProgram}.
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #FAF9F6;">
      <tr>
        <td align="center" style="padding: 36px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" class="email-container" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 1px solid #E2DFD7; border-radius: 8px; overflow: hidden;">
            <tr>
              <td style="height: 4px; background-color: #14452F; font-size: 0; line-height: 0;">&nbsp;</td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 26px 36px 20px 36px; border-bottom: 1px solid #EFECE4;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td align="left" valign="middle">
                      <span style="font-size: 19px; font-weight: 800; color: #141413; letter-spacing: -0.01em;">
                        Northbridge Academy
                      </span>
                    </td>
                    <td align="right" valign="middle">
                      <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #14452F;">
                        Baghbanpura, Lahore
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 30px 36px 20px 36px;">
                <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #5C5B55;">
                  Submission Confirmed &middot; ${safeIntake}
                </p>
                <h1 style="margin: 0 0 16px 0; font-size: 26px; line-height: 1.2; font-weight: 800; color: #141413;">
                  ${headline}
                </h1>
                <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #5C5B55;">
                  ${introParagraph}
                </p>
              </td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 8px 36px 28px 36px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #F2F0EB; border: 1px solid #E2DFD7; border-radius: 6px;">
                  <tr>
                    <td style="padding: 20px 24px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr>
                          <td class="stack-column" width="50%" valign="top" style="padding-bottom: 14px;">
                            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #5C5B55; margin-bottom: 4px;">
                              Reference Code
                            </div>
                            <div style="font-family: 'Courier New', Courier, monospace; font-size: 14px; font-weight: 700; color: #14452F;">
                              ${safeRef}
                            </div>
                          </td>
                          <td class="stack-column" width="50%" valign="top" style="padding-bottom: 14px;">
                            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #5C5B55; margin-bottom: 4px;">
                              Date Logged
                            </div>
                            <div style="font-size: 14px; font-weight: 600; color: #141413;">
                              ${safeDate}
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td class="stack-column" width="50%" valign="top">
                            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #5C5B55; margin-bottom: 4px;">
                              Selected Program
                            </div>
                            <div style="font-size: 14px; font-weight: 700; color: #141413;">
                              ${safeProgram}
                            </div>
                          </td>
                          <td class="stack-column" width="50%" valign="top">
                            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #5C5B55; margin-bottom: 4px;">
                              Preferred Shift
                            </div>
                            <div style="font-size: 14px; font-weight: 600; color: #141413;">
                              ${safeIntake}
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 0 36px 28px 36px;">
                <h2 style="margin: 0 0 14px 0; font-size: 18px; font-weight: 700; color: #141413; border-bottom: 1px solid #EFECE4; padding-bottom: 10px;">
                  Next Steps at Baghbanpura Campus
                </h2>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td width="30" valign="top" style="padding: 6px 0; font-family: 'Courier New', Courier, monospace; font-size: 12px; font-weight: 700; color: #14452F;">01.</td>
                    <td valign="top" style="padding: 6px 0 12px 0;">
                      <div style="font-size: 14px; font-weight: 700; color: #141413;">Coordinator Call &amp; Batch Confirmation</div>
                      <div style="font-size: 13px; line-height: 1.55; color: #5C5B55;">Our admissions desk will contact you within 1 working day to confirm Morning or Evening class timings.</div>
                    </td>
                  </tr>
                  <tr>
                    <td width="30" valign="top" style="padding: 6px 0; font-family: 'Courier New', Courier, monospace; font-size: 12px; font-weight: 700; color: #14452F;">02.</td>
                    <td valign="top" style="padding: 6px 0 4px 0;">
                      <div style="font-size: 14px; font-weight: 700; color: #141413;">Result Card &amp; Merit Concession</div>
                      <div style="font-size: 13px; line-height: 1.55; color: #5C5B55;">Bring a copy of your Class 8 or Matric mark sheet to Main Baghbanpura Bazaar campus for merit fee concession (25%–75% off).</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 0 36px 30px 36px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="background-color: #14452F; border-radius: 6px;">
                      <a href="${safePortalUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 12px 24px; font-size: 14px; font-weight: 700; color: #FFFFFF; text-decoration: none;">
                        View Fee Structure &amp; Programs &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="mobile-padding" style="padding: 24px 36px; background-color: #0B2A1D; color: #FFFFFF;">
                <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: 700;">
                  Northbridge Academy &middot; Baghbanpura Bazaar, Lahore
                </p>
                <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #C9D6CF;">
                  Main Baghbanpura Bazaar, near Shalimar Link Road, Lahore<br />
                  +92 (42) 3685-0194 &middot; admissions@northbridgeacademy.pk
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html };
}

import {
  ACADEMY_CONTACT,
  FACULTY_MEMBERS,
  MILESTONES,
} from '../data/academyData';
import { PageHeader } from '../components/PageHeader';
import { CampusMap } from '../components/CampusMap';
import { RedCheck } from '../components/Mark';
import { AcademyImage } from '../components/AcademyImage';
import studyHall from '../assets/images/academy_studio_lab_1795697559080.jpg';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Northbridge Academy, Main Baghbanpura Bazaar, Lahore');

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
      <PageHeader
        title="About"
        deck="A coaching academy on Main Baghbanpura Bazaar, teaching Matric and Inter students under BISE Lahore since 2011."
        meta={[
          { label: 'Established', value: '2011' },
          { label: 'Campus', value: 'Baghbanpura, Lahore' },
          { label: 'Students', value: 'Matric and Inter' },
        ]}
      />

      <section className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="font-poster text-[clamp(2rem,4.2vw,3.4rem)]">
            Six programs, taught properly.
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            Since 2011, Northbridge Academy has taught students from
            Baghbanpura, Shalimar, and Singhpura. The routine has not changed
            much: daily lectures, past-paper drills, and a chapter test every
            Saturday.
          </p>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            We teach six BISE Lahore programs only: Matric Science, Matric Arts,
            FSc Pre-Medical, FSc Pre-Engineering, ICS, and FA. Every batch gets
            the same small-group attention, whether it is a morning or evening
            shift.
          </p>
        </div>

        <aside className="lg:col-span-5">
          <dl className="border-t-2 border-ink">
            {[
              { label: 'Founded', value: '2011' },
              {
                label: 'Campus',
                value:
                  'Main Baghbanpura Bazaar, near Shalimar Link Road, Lahore',
              },
              { label: 'Hours', value: 'Monday to Saturday, 08:00–19:30' },
              { label: 'Board', value: 'BISE Lahore' },
              { label: 'Batch size', value: '25–30 students' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between gap-6 border-b border-rule py-3.5"
              >
                <dt className="shrink-0 text-xs text-muted">{item.label}</dt>
                <dd className="max-w-[26ch] text-right text-sm font-medium leading-snug text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="mt-14 border-t border-rule pt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <AcademyImage
              src={studyHall}
              alt="Students working at long desks in the Northbridge Academy study hall"
              caption="Study hall, Main Baghbanpura Bazaar"
            />
          </div>

          <aside className="lg:col-span-4 lg:pl-4">
            <p className="file-line text-pen">Plate 01</p>
            <h3 className="mt-4 font-poster text-[clamp(1.6rem,2.6vw,2.15rem)]">
              A room built for the middle of the term.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Long tables, the board pairing scheme within reach, and a teacher
              walking the row. This is where a Tuesday lecture becomes a
              Saturday mark.
            </p>

            <ul className="mt-6 border-t border-rule">
              {[
                { label: 'Batch size', value: '25–30' },
                { label: 'Shifts', value: 'Morning / Evening' },
                { label: 'Marked test', value: 'Every Saturday' },
              ].map((row) => (
                <li
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 border-b border-rule py-3"
                >
                  <span className="text-sm text-ink-soft">{row.label}</span>
                  <span className="font-mono text-xs font-medium text-ink">
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="mt-14 bg-ink py-12 text-paper sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <RedCheck className="h-10 w-10" />
            <p className="mt-5 text-sm leading-relaxed text-paper/50">
              From the principal's desk
            </p>
          </div>
          <blockquote className="lg:col-span-9">
            <p className="font-poster text-[clamp(1.65rem,3.4vw,2.65rem)] leading-[1.1] text-paper">
              &ldquo;Strong fundamentals in 9th through 12th grade build the
              foundation for every doctor, engineer, and scholar.&rdquo;
            </p>
            <footer className="mt-5 text-sm text-paper/60">
              Prof. Muhammad Tariq, Principal
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="py-14">
        <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
          The first fifteen years.
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((item) => (
            <div
              key={item.year}
              className="relative border-t-2 border-ink pt-4 before:absolute before:-top-[5px] before:left-0 before:h-2 before:w-2 before:bg-pen"
            >
              <p className="font-mono text-xs font-medium text-pen">
                {item.year}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-rule py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
            Who teaches here.
          </h2>
          <p className="max-w-[44ch] text-sm leading-relaxed text-muted">
            Four subject specialists, each responsible for one part of the BISE
            Lahore syllabus.
          </p>
        </div>

        <div className="mt-8 border-t-2 border-ink">
          {FACULTY_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="grid gap-4 border-b border-rule py-6 lg:grid-cols-12 lg:gap-6"
            >
              <div className="lg:col-span-3">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 text-xs font-medium text-pen">
                  {member.role}
                </p>
              </div>
              <div className="text-sm leading-relaxed text-muted lg:col-span-3">
                <p>{member.department}</p>
                <p className="mt-1">At Northbridge since {member.tenureSince}</p>
                <p className="mt-2 text-xs">{member.credentials}</p>
              </div>
              <p className="text-sm leading-relaxed text-ink-soft lg:col-span-6">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-rule py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
              Find the campus.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-soft">
              The academy is on Main Baghbanpura Bazaar, near Shalimar Link
              Road. The Orange Line and GT Road are both close by.
            </p>

            <address className="mt-6 space-y-3 border-t border-rule pt-5 text-sm not-italic leading-relaxed text-ink-soft">
              <p>{ACADEMY_CONTACT.address}</p>
              <p>{ACADEMY_CONTACT.hours}</p>
              <p className="font-mono text-[13px] text-ink">
                {ACADEMY_CONTACT.phone}
              </p>
              <p className="break-all text-[13px]">{ACADEMY_CONTACT.email}</p>
            </address>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex border-b-2 border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-pen hover:text-pen"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="lg:col-span-7">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the Northbridge Academy location in Google Maps"
              className="block border border-ink/30 bg-sheet p-2 transition-colors hover:border-ink sm:p-3"
            >
              <CampusMap />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

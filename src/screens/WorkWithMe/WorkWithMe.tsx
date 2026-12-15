import { CalendarClock, Handshake, MessageSquare, Send } from 'lucide-react';
import { WorkWithMeForm } from '~/features/work-with-me/WorkWithMeForm';

const GOOD_FITS = [
  {
    title: 'Landing pages',
    description: 'A small business that needs one page that actually converts.',
  },
  {
    title: 'Event and conference apps',
    description: 'Schedules, speakers, tickets. Live for a weekend, then done.',
  },
  {
    title: 'Wedding sites and RSVPs',
    description: 'A real date on the calendar and a guest list to collect.',
  },
  {
    title: 'Registries and gift lists',
    description: 'Babies, weddings, birthdays. Simple, shareable, no ads.',
  },
  {
    title: 'QR code menus',
    description:
      'Restaurants that want their menu editable without a designer.',
  },
  {
    title: 'Small internal tools',
    description: 'The spreadsheet that has outgrown itself. Dashboards, forms.',
  },
];

const NOT_FITS = [
  'Ongoing retainers or open-ended products',
  'Full-time or contract roles',
  'Projects without a clear end state',
];

const STEPS = [
  {
    icon: Send,
    title: 'Send me the details',
    description:
      'Use the form below. The more you tell me, the faster I can give you a straight answer.',
  },
  {
    icon: MessageSquare,
    title: 'A short call, or just email',
    description:
      'We scope it together. Async is fine, and often faster. I will ask the awkward questions early.',
  },
  {
    icon: CalendarClock,
    title: 'Fixed scope, price and end date',
    description:
      'You know what you are getting, what it costs and when it lands before I write a line of code.',
  },
  {
    icon: Handshake,
    title: 'Or an introduction',
    description:
      'If it is not a fit for me, I will point you at someone in my network who can do it properly.',
  },
];

export function WorkWithMeScreen() {
  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-2 pt-16 pb-8">
        <h1 className="text-center text-cyan-400 [text-shadow:0_0_16px_rgba(34,211,238,0.6)]">
          Got a small project? I do weekend builds.
        </h1>
        <p className="mt-8 text-lg">
          I have a full-time job I love, so I&apos;m not for hire in the
          traditional sense. What I do take on are small projects with a clear
          scope and a real end date, built on weekends.
        </p>
        <p className="mt-4 text-lg">
          And if your project is a better fit for someone else, I know plenty of
          capable engineers and designers I can connect you with. So it&apos;s
          worth reaching out either way.
        </p>
      </section>

      <section className="mx-auto w-full max-w-3xl px-2 py-12">
        <h2 className="mb-2 text-cyan-400">Things I&apos;d love to build</h2>
        <p className="mb-6 text-muted-foreground">
          Examples to spark ideas, not a menu. If yours isn&apos;t here, tell me
          about it anyway.
        </p>
        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
          {GOOD_FITS.map((fit) => (
            <li
              key={fit.title}
              className="rounded-lg border-2 border-cyan-400/50 bg-background-secondary/40 p-4"
            >
              <h3 className="mb-1 text-base font-semibold text-cyan-400">
                {fit.title}
              </h3>
              <p className="text-sm text-muted-foreground">{fit.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-3xl px-2 py-12">
        <h2 className="mb-4 text-cyan-400">What I can&apos;t take on</h2>
        <ul className="flex list-none flex-col gap-2 p-0">
          {NOT_FITS.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="text-muted-foreground">
                &times;
              </span>
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-lg border border-cyan-400/40 bg-background-secondary/40 p-4 text-sm">
          If your project falls in this bucket, still feel free to reach out. I
          may know the right person for it.
        </p>
      </section>

      <section className="mx-auto w-full max-w-3xl px-2 py-12">
        <h2 className="mb-6 text-cyan-400">How it works</h2>
        <ol className="flex list-none flex-col gap-5 p-0">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-cyan-400/70 text-cyan-400"
              >
                <step.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold">
                  <span className="text-cyan-400">{index + 1}.</span>{' '}
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-3xl px-2 py-12 pb-24">
        <h2 className="mb-2 text-cyan-400">Tell me about it</h2>
        <p className="mb-8 text-muted-foreground">
          Everything except your name, email and the brief is optional. You get
          a copy of your submission by email.
        </p>
        <WorkWithMeForm />
      </section>
    </>
  );
}

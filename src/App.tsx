import { demos, type Demo } from "./demos";
import { ThemeToggle } from "./ThemeToggle";

const STANDARD_URL = "https://github.com/optivem/demo#the-demo-app-standard";
const BOOKING_URL = "https://calendly.com/valentinajemuovic/process-automation";

function DemoGrid({ items }: { items: Demo[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] gap-4 p-0">
      {items.map((demo) => (
        <DemoCard key={demo.name} demo={demo} />
      ))}
    </ul>
  );
}

function Laptop({ demo }: { demo: Demo }) {
  return (
    <a href={demo.url} className="mb-2 block" aria-label={`Open the ${demo.name} demo`}>
      <div className="rounded-t-[10px] border-[6px] border-b-[10px] border-[#1f2937] bg-[#1f2937]">
        <img
          src={demo.screenshot}
          alt={`${demo.name} demo on a desktop screen`}
          width={1280}
          height={800}
          loading="lazy"
          className="block aspect-[16/10] w-full rounded-[3px] object-cover object-top"
        />
      </div>
      <div className="mx-[-6%] h-2.5 rounded-b-[8px] bg-[#9ca3af]" />
    </a>
  );
}

function DemoCard({ demo }: { demo: Demo }) {
  return (
    <li className="flex flex-col gap-2 rounded-[10px] border border-(--t-border) bg-(--t-surface) p-5">
      <Laptop demo={demo} />
      <h2 className="m-0 text-xl font-semibold">{demo.name}</h2>
      <p className="m-0 flex-1 text-(--t-muted)">{demo.summary}</p>
      <span className="text-sm">{demo.languages.join(" · ")}</span>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <a className="inline-flex min-h-11 items-center font-semibold" href={demo.url}>
          Open the demo
        </a>
        <a className="inline-flex min-h-11 items-center font-semibold" href={demo.repo}>
          Source
        </a>
        {demo.guide && (
          <a className="inline-flex min-h-11 items-center font-semibold" href={demo.guide}>
            Guided tour
          </a>
        )}
      </div>
    </li>
  );
}

export function App() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-8 pb-12">
      <div className="mb-2 flex items-start justify-between gap-4">
        <h1 className="m-0 text-[1.75rem] font-bold">Optivem demos</h1>
        <ThemeToggle />
      </div>
      <p className="m-0 mb-8 max-w-2xl text-(--t-muted)">
        Small, phone-first web apps, one per line of work. All data, companies and people are invented. In every demo
        the AI suggests, shows its reason and confidence, and a person decides.
      </p>
      <DemoGrid items={demos.filter((demo) => demo.section === "ai")} />
      <h2 className="mt-12 mb-2 text-xl font-bold">How we build it</h2>
      <p className="m-0 mb-6 max-w-2xl text-(--t-muted)">
        One system built three times, kept in step by the same specs, acceptance tests and release pipeline.
      </p>
      <DemoGrid items={demos.filter((demo) => demo.section === "engineering")} />
      <section className="mt-12 max-w-2xl rounded-[10px] border border-(--t-border) bg-(--t-surface) p-5">
        <h2 className="m-0 mb-2 text-xl font-bold">About me</h2>
        <p className="m-0 mb-3 text-(--t-muted)">
          I'm Valentina Jemuović. I automate business processes with AI: first I watch how the work is actually done,
          then I simplify it, and only then do I automate what's worth automating. In my systems the AI suggests and a
          person decides, and the results are checked with automated tests.
        </p>
        <p className="m-0 mb-4 text-(--t-muted)">
          I've worked in business process automation for 10+ years, as an analyst, project manager and developer.
        </p>
        <a className="inline-flex min-h-11 items-center font-semibold" href={BOOKING_URL}>
          Book a 30-minute call about process automation
        </a>
      </section>
      <footer className="mt-10 text-sm text-(--t-muted)">
        Every AI demo follows the <a href={STANDARD_URL}>demo-app standard</a>.
      </footer>
    </main>
  );
}

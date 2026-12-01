import { demos, type Demo } from "./demos";
import { ThemeToggle } from "./ThemeToggle";

const STANDARD_URL = "https://github.com/optivem/demo#the-demo-app-standard";

function DemoCard({ demo }: { demo: Demo }) {
  return (
    <li className="flex flex-col gap-2 rounded-[10px] border border-(--t-border) bg-(--t-surface) p-5">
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
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4 p-0">
        {demos.map((demo) => (
          <DemoCard key={demo.name} demo={demo} />
        ))}
      </ul>
      <footer className="mt-10 text-sm text-(--t-muted)">
        Every demo follows the <a href={STANDARD_URL}>demo-app standard</a>.
      </footer>
    </main>
  );
}

import Image from "next/image";
import screenshot from "@/public/screenshot.jpg";

const REPO = "https://github.com/hkrdrm/rust-radar";

const features = [
  {
    title: "Live radar every two minutes",
    body: "NOAA MRMS composite reflectivity for the continental US and nearby waters, drawn as map tiles by the Rust server.",
  },
  {
    title: "Hurricanes from the source",
    body: "Active storms from the National Hurricane Center: forecast cones, tracks and wind fields. Click a storm for its latest advisory.",
  },
  {
    title: "72-hour replay",
    body: "Every frame is kept for three days. Scrub back through a landfall or play it at up to 100× speed.",
  },
  {
    title: "GOES satellite",
    body: "Optional infrared and GeoColor imagery from NASA GIBS, kept in step with the radar time slider.",
  },
  {
    title: "Yours to run",
    body: "One small binary, no accounts, no API keys, no tracking. Runs on a 1 GB VPS (about 55 MB idle) or on your laptop.",
  },
  {
    title: "Open source",
    body: "MIT licensed. Rust server, plain-JavaScript MapLibre front end, and a Tauri desktop app for Linux.",
  },
];

const installs = [
  {
    title: "Desktop app",
    note: "Linux · .deb or AppImage",
    body: "Everything runs on your machine. Radar is collected while the window is open and catches up on the last two hours when you reopen it.",
    code: "sudo apt install ./rust-radar_*.deb",
    link: { href: `${REPO}/releases`, label: "Download from Releases" },
  },
  {
    title: "Run from source",
    note: "Any OS with Rust",
    body: "The first start fills in the last six hours of radar from NOAA's AWS bucket. That takes a few minutes and about 200 MB.",
    code: `git clone ${REPO}\ncd rust-radar\ncargo run --release\n# open http://127.0.0.1:8080`,
    link: { href: `${REPO}#run`, label: "README" },
  },
  {
    title: "Host it",
    note: "Ubuntu · nginx · password",
    body: "A script builds a static binary, installs a locked-down systemd service and puts it behind nginx with a password.",
    code: "cp deploy/.env.example deploy/.env\ndeploy/deploy.sh install",
    link: { href: `${REPO}/blob/master/deploy/README.md`, label: "Deploy guide" },
  },
];

const sources = [
  { name: "NOAA MRMS", href: "https://www.nssl.noaa.gov/projects/mrms/", what: "radar" },
  { name: "NOAA National Hurricane Center", href: "https://www.nhc.noaa.gov/", what: "storms" },
  { name: "NASA GIBS", href: "https://earthdata.nasa.gov/gibs", what: "GOES satellite imagery" },
  { name: "OpenFreeMap", href: "https://openfreemap.org/", what: "basemap, © OpenStreetMap contributors" },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <Image src="/logo.png" alt="" width={28} height={28} />
          rust-radar
        </a>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a href="#features" className="hidden hover:text-foreground sm:inline">
            Features
          </a>
          <a href="#install" className="hidden hover:text-foreground sm:inline">
            Install
          </a>
          <a href={REPO} className="flex items-center gap-1.5 hover:text-foreground">
            <GitHubIcon />
            GitHub
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 text-center sm:px-6 sm:pt-16">
          <p className="mb-4 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted">
            Free and open source · MIT
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Your own live <span className="text-accent">hurricane radar</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-muted">
            rust-radar pulls NOAA radar and National Hurricane Center storm data, keeps 72 hours of it, and serves a
            fast, zoomable map you can replay. Run it on your laptop or your own server.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`${REPO}/releases`}
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-accent-ink hover:brightness-110"
            >
              Download
            </a>
            <a
              href={REPO}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-surface"
            >
              <GitHubIcon />
              View source
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <figure className="overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/50">
            <Image
              src={screenshot}
              alt="rust-radar map of the US and Caribbean: live radar over GOES GeoColor satellite imagery, with the replay slider and layer controls along the bottom."
              placeholder="blur"
              preload
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="h-auto w-full"
            />
          </figure>
        </section>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What it does</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="font-medium">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="install" className="mx-auto max-w-6xl scroll-mt-8 px-4 pb-20 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Get it running</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {installs.map((i) => (
              <div key={i.title} className="flex min-w-0 flex-col rounded-xl border border-border bg-surface p-5">
                <h3 className="font-medium">{i.title}</h3>
                <p className="text-xs text-muted">{i.note}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{i.body}</p>
                <pre className="mt-4 overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs leading-relaxed">
                  {i.code}
                </pre>
                <a href={i.link.href} className="mt-auto pt-4 text-sm font-medium text-accent hover:underline">
                  {i.link.label} →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="grid gap-8 rounded-xl border border-border p-6 md:grid-cols-2">
            <div>
              <h2 className="font-semibold">Data</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {sources.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} className="text-foreground hover:underline">
                      {s.name}
                    </a>{" "}
                    · {s.what}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-semibold">Not an official source</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                rust-radar is an unofficial hobby project with no connection to NOAA, the National Hurricane Center or
                NASA. Data can be late, incomplete or wrong. For safety decisions, follow the{" "}
                <a href="https://www.nhc.noaa.gov/" className="text-foreground underline">
                  National Hurricane Center
                </a>
                , your local{" "}
                <a href="https://www.weather.gov/" className="text-foreground underline">
                  National Weather Service office
                </a>{" "}
                and local officials.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted sm:px-6">
          <span>rust-radar · MIT License</span>
          <div className="flex gap-5">
            <a href={`${REPO}/issues`} className="hover:text-foreground">
              Issues
            </a>
            <a href={`${REPO}/blob/master/CONTRIBUTING.md`} className="hover:text-foreground">
              Contributing
            </a>
            <a href={REPO} className="hover:text-foreground">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

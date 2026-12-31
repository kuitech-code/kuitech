import { ArrowRight, Code2, Globe, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-tech-grid pt-16 pb-24 sm:pt-24 sm:pb-32">
      {/* Subtle Tech Blue Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Pitch */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              Available for websites, Applications & Systems
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              We Build Modern Software{" "}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                and Systems that help you grow.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Digital solutions for businesses, schools, health providers, farms and community organizations. Some projects help customers find a service online. Others make everyday work easier, like tracking sales, managing records or handling business processes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-sky-500/50 hover:bg-slate-800"
              >
                Request a Quote
              </a>
            </div>
          </div>

          {/* Right Stack Architecture Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-sm">
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">stack.config.js</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                  <div className="rounded-lg bg-sky-500/10 p-2.5 text-sky-400">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Applications</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Custom apps for your needs, from simple tools to complex platforms that scale with your business.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                  <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400">
                    <Globe className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Websites</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Explain your services and help customers contact you, while also helping customers browse your products and make enquiries or purchases.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                  <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400">
                    <Layers className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Systems</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      All your business processes in one place, with a system that helps you manage your operations and data efficiently.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

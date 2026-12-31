import { Code2, Globe, Layers, CheckCircle2 } from "lucide-react";
import { SERVICES } from "../data/siteData";

const ICONS = {
  "custom-code": Code2,
  "wordpress-squarespace": Globe,
  "odoo": Layers,
  "telegram-bots": CheckCircle2,
};

export default function Services() {
  return (
    <section id="services" className="border-t border-slate-800/80 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-400">
            What We Build
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            End-to-End Digital Solutions
          </h2>
          <p className="mt-4 text-slate-400">
           Whatever you, your business or organization needs. We build custom digital tools tailored to you, from e-book platforms and online shops to business websites that connect you with customers. We also create apps for daily tasks, all-in-one systems for stock, sales and invoicing, and informative websites for schools, health clinics and communities.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id] || Code2;
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition hover:border-sky-500/40 hover:bg-slate-900/80"
              >
                <div>
                  <div className="mb-5 inline-flex rounded-xl bg-sky-500/10 p-3 text-sky-400 ring-1 ring-sky-500/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-1 font-mono text-xs text-sky-400">{service.stack}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

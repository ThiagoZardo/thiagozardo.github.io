import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  CheckCheck,
  Cloud,
  CodeXml,
  FileDown,
  GitBranch,
  GitCommitHorizontal,
  Github,
  Linkedin,
  ListChecks,
  Mail,
  MessageCircle,
  MonitorCheck,
  ScanSearch,
  Server,
  ShieldCheck,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { MobileMenu, CopyEmail } from "@/components/common/actions";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { content, profile, stack, type Locale, type PortfolioContent } from "@/lib/content";
import { whatsappUrl } from "@/lib/utils";

const icons = {
  sandbox: [CodeXml, Boxes, ShieldCheck],
  pipeline: [GitCommitHorizontal, GitBranch, Cloud],
  diagnosis: [TriangleAlert, ScanSearch, Wrench],
  automation: [ListChecks, BrainCircuit, CheckCheck],
};

function Flow({ item }: { item: PortfolioContent["cases"][number] }) {
  return (
    <ol className="flow">
      {item.steps.map((label, index) => {
        const Icon = icons[item.id][index];
        return (
          <li key={label}>
            <Icon aria-hidden />
            {label}
            {index < 2 && <ArrowRight aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}

function Social() {
  return (
    <>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        <Linkedin aria-hidden />
        LinkedIn
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer">
        <Github aria-hidden />
        GitHub
      </a>
    </>
  );
}

export function PortfolioPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other = locale === "pt" ? "en" : "pt";
  const navigation = (
    <nav aria-label={t.navigation}>
      {t.nav.map((n) => (
        <a key={n.href} href={n.href}>
          {n.label}
        </a>
      ))}
    </nav>
  );
  const resume = (
    <a href={`/thiago-zardo-${locale}.pdf`}>
      <FileDown aria-hidden />
      {t.resume}
    </a>
  );
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header lang={locale}>
        <div className="shell bar">
          <a href="#main" className="brand">
            <span>TZ</span>Thiago Zardo
          </a>
          {navigation}
          <div className="tools">
            <a className="language" href={`/${other}/`} hrefLang={other}>
              <span aria-current="page">{locale.toUpperCase()}</span> / {other.toUpperCase()}
              <span className="sr-only"> — {t.language}</span>
            </a>
            <a className="quick" href="#contact">
              {t.nav.at(-1)?.label}
            </a>
            <MobileMenu label={t.navigation}>
              {navigation}
              <Social />
              {resume}
            </MobileMenu>
          </div>
        </div>
      </header>
      <main id="main" lang={locale}>
        <section className="hero shell">
          <div>
            <p className="location">{t.hero.location}</p>
            <h1>{profile.name}</h1>
            <p className="role">Software Engineer</p>
            <p className="areas">Full Stack · Backend · Cloud &amp; DevOps</p>
            <p className="summary">{t.hero.summary}</p>
            <div className="actions">
              <a className="primary" href="#experience">
                {t.hero.experience}
                <ArrowDown />
              </a>
              <a className="secondary" href="#work">
                {t.hero.work}
              </a>
            </div>
            <div className="social">
              <Social />
              <a href={`mailto:${profile.email}`}>
                <Mail />
                E-mail
              </a>
              {resume}
            </div>
          </div>
          <aside>
            <p className="label">{t.hero.featured}</p>
            <h2>{t.hero.title}</h2>
            <p>{t.hero.detail}</p>
            <Flow item={t.cases[0]} />
            <a href="#sandbox">
              {t.hero.link}
              <ArrowDown />
            </a>
          </aside>
        </section>
        <section id="experience" className="dark">
          <div className="shell section">
            <h2>{t.experience}</h2>
            {t.companies.map((c) => (
              <article key={c.name} className="company">
                <div>
                  <h3>
                    {c.website ? (
                      <a href={c.website} target="_blank" rel="noreferrer">
                        <Image src={`/marks/${c.mark}.png`} width={36} height={36} alt="" />
                        {c.name}
                        <ArrowUpRight />
                      </a>
                    ) : (
                      <>
                        <Server aria-hidden />
                        {c.name}
                      </>
                    )}
                  </h3>
                  {c.roles.map((role) => (
                    <p key={role}>{role}</p>
                  ))}
                </div>
                <div>
                  <ul>
                    {c.contributions.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="tech">{c.technologies.join(" · ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="work" className="shell section">
          <h2>{t.work}</h2>
          {t.cases.map((item) => (
            <article key={item.id} id={item.id} className="case">
              <div>
                <h3>{item.title}</h3>
                <Flow item={item} />
              </div>
              <dl>
                {[item.problem, item.action, item.result].map((v, i) => (
                  <div key={v}>
                    <dt>{t.labels[i]}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </section>
        <section className="trace">
          <div className="shell section">
            <h2>{t.investigation}</h2>
            <ol>
              {t.chain.map(([name, signal]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{signal}</span>
                </li>
              ))}
            </ol>
            <div className="phases">
              {t.phases.map((p) => (
                <div key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="capabilities" className="shell section">
          <h2>{t.technologies}</h2>
          <div className="stack">
            {stack.map((group, i) => (
              <div key={t.groups[i]}>
                <h3>{t.groups[i]}</h3>
                <ul>
                  {group.map(([name, icon]) => (
                    <li key={name}>
                      <Image src={`/marks/${icon}.svg`} width={21} height={21} alt="" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="ai">
            <h3>
              <MonitorCheck />
              {t.ai}
            </h3>
            <p>{t.aiDescription}</p>
          </div>
        </section>
        <section id="proof" className="shell section">
          <h2>{t.proof}</h2>
          <TestimonialCarousel testimonials={t.quotes} labels={t.carousel} />
        </section>
        <section id="contact" className="dark">
          <div className="shell section">
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <div className="actions">
              <a className="primary" href={`mailto:${profile.email}`}>
                <Mail />
                {t.contact.email}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden />
                WhatsApp
              </a>
              <Social />
              {resume}
            </div>
            <CopyEmail labels={t.contact} />
          </div>
        </section>
      </main>
      <footer lang={locale} className="dark">
        <div className="shell">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#main">{t.top} ↑</a>
        </div>
      </footer>
    </>
  );
}

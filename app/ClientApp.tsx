"use client";

import { useMemo, useState } from "react";

import { en } from "./content/en";
import { pt } from "./content/pt";
import type { SiteContent } from "./lib/types";
import { ExperienceItem, type Experience } from "./components/ExperienceItem";
import { HeroArc } from "./components/HeroArc";
import { KeyboardNav } from "./components/KeyboardNav";
import { LanguageToggle } from "./components/LanguageToggle";
import { NavBar } from "./components/NavBar";
import { Section } from "./components/Section";
import { type Language } from "./lib/i18n";
import { useLanguage } from "./lib/useLanguage";

function getContent(lang: Language): SiteContent {
  return lang === "en" ? (en as unknown as SiteContent) : pt;
}

const SECTION_IDS = [
  "biography",
  "experience",
  "skills",
  "education",
  "contact",
] as const;

export function ClientApp() {
  const { lang, setLang, toggle } = useLanguage();
  const c = useMemo(() => getContent(lang), [lang]);
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="appRoot">
      <KeyboardNav
        sectionIds={[...SECTION_IDS]}
        onToggleHelp={() => setHelpOpen((v) => !v)}
        onToggleLanguage={toggle}
      />

      <LanguageToggle lang={lang} onChange={setLang} />

      {helpOpen && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setHelpOpen(false)}
        >
          <div className="overlayPanel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 14,
              }}
            >
              <h3 className="overlayTitle" style={{ margin: 0 }}>
                Keyboard Shortcuts
              </h3>
              <button
                type="button"
                className="overlayClose"
                onClick={() => setHelpOpen(false)}
              >
                Esc
              </button>
            </div>
            <div className="overlayGrid">
              <code>↑ / ↓</code>
              <span>Previous / next section</span>
              <code>PageUp / PageDown</code>
              <span>Jump sections</span>
              <code>Home / End</code>
              <span>Top / bottom</span>
              <code>?</code>
              <span>Toggle this help</span>
              <code>L</code>
              <span>Toggle language (PT / EN)</span>
            </div>
          </div>
        </div>
      )}

      <a href="#biography" className="skipLink">
        Skip to content
      </a>

      <div className="container">
        {/* ── HERO ── */}
        <header className="hero">
          <h1 className="heroName">Bruno Schallenberger</h1>

          <div className="heroGrid">
            <HeroArc />
            <div className="heroInfo">
              <span className="heroInfoLine">
                {c.headline.split("\n").map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>
              <span className="heroInfoLine">
                {c.location.split("\n").map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>
              <span className="heroInfoLine">{c.navHint}</span>
            </div>
          </div>
        </header>

        {/* ── BIOGRAPHY ── */}
        <Section id="biography" title={c.sections.biography.title}>
          <div className="bioGrid">
            {c.sections.biography.grid.flatMap((row, ri) =>
              row.map((cell, ci) => <span key={`${ri}-${ci}`}>{cell}</span>)
            )}
          </div>
        </Section>

        {/* ── EXPERIENCE ── */}
        <Section id="experience" title={c.sections.experience.title}>
          {(c.sections.experience.items as unknown as Experience[]).map(
            (item, i) => (
              <ExperienceItem
                key={`${item.company}-${item.period}`}
                item={item}
                index={i}
              />
            )
          )}
        </Section>

        {/* ── SKILLS ── */}
        <Section id="skills" title={c.sections.skills.title}>
          <p className="skillsPrefix">{c.sections.skills.prefix}</p>
          <ul className="skillsList">
            {c.sections.skills.items.map((s) => (
              <li
                key={s.label}
                style={{ paddingLeft: `${12 + s.indent * 24}px` }}
              >
                {s.label} <span className="skillsArrow">&#9655;</span>
              </li>
            ))}
          </ul>
          <div
            style={{
              marginTop: 24,
              fontSize: "var(--font-size-xs)",
              color: "var(--dim)",
              lineHeight: 1.8,
            }}
          >
            <p>• {c.sections.skills.techLine}</p>
            <p>• {c.sections.skills.practiceLine}</p>
            <p>• {c.sections.skills.aiLine}</p>
          </div>
        </Section>

        {/* ── EDUCATION ── */}
        <Section id="education" title={c.sections.education.title}>
          {c.sections.education.items.map((ed) => (
            <div key={ed.title} className="eduItem">
              <div className="eduTitle">{ed.title}</div>
              {ed.meta && <div className="eduMeta">{ed.meta}</div>}
              {ed.detail && <div className="eduMeta">{ed.detail}</div>}
            </div>
          ))}
        </Section>

        {/* ── CONTACT ── */}
        <Section id="contact" title={c.sections.contact.title}>
          <div className="contactRow">
            {c.sections.contact.items.map((it) =>
              it.href ? (
                <a key={it.label} href={it.href} target="_blank" rel="noreferrer">
                  {it.label}
                </a>
              ) : (
                <span key={it.label}>{it.label}</span>
              )
            )}
          </div>
          <div className="copyright">{c.sections.contact.copy}</div>
        </Section>
      </div>

      <NavBar nav={c.nav} />
    </div>
  );
}

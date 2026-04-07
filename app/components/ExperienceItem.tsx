"use client";

import { useState } from "react";

export type Experience = {
  company: string;
  role: string;
  period: string;
  bullets: readonly string[];
};

export function ExperienceItem({
  item,
  index,
}: {
  item: Experience;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="expItem">
      <div className="expHeader">
        <div className="expLeft">
          <div className="expNumLine">
            <span className="expPrefix">[/&gt;</span>{" "}
            <span className="expNum">{num}</span>
          </div>
          <div className="expTitle">
            <span className="expCompany">{item.company}</span>{" "}
            <span className="expRole">{item.role}</span>
          </div>
          <button
            type="button"
            className="expToggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            {open ? "Read Less" : "Read More"}{" "}
            <span className="expDotGreen">&#9632;</span>{" "}
            <span className="expDotRed">&#9632;</span>
          </button>
        </div>
        <span className="expPeriod">{item.period}</span>
      </div>

      {open && (
        <ul className="expBullets">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

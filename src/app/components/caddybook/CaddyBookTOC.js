'use client';
import React from "react";
import "../../(content)/caddybook/caddybook.css";

const chapters = [
  { page: 2, name: "Position", sub: "where you are", fraction: "①" },
  { page: 3, name: "Terrain", sub: "what surrounds you", fraction: "②" },
  { page: 4, name: "Forces", sub: "what's acting on you", fraction: "③" },
  { page: 5, name: "Questions", sub: "what matters now", fraction: "④" },
  { page: 6, name: "Pace", sub: "where tempo ties in", fraction: "⑤" },
  { page: 7, name: "Options", sub: "how to scan for lines", fraction: "⑥" },
  { page: 8, name: "Readiness", sub: "when clarity compounds", fraction: "⑦" },
];

export default function CaddyBookTOC({ goTo }) {
  return (
    <>
      <div className="doc-header toc-doc-header">
        <span className="brand-left">Far Flung Change · the Caddy Book</span>
        <span className="brand-right">Forging Fog Into Focus</span>
      </div>
      <div className="toc-page">
        <p className="toc-eyebrow">
          <span className="toc-eyebrow-left">The Course:</span> ⑦ Essential Elements of Orientation
        </p>
        <p className="toc-instructions">Click a chapter to go directly there, or use the navigation buttons below.</p>
        <ul className="toc-list">
          {chapters.map((chapter, i) => (
            <li key={chapter.page}>
              <button
                type="button"
                className="toc-item"
                onClick={() => goTo(chapter.page)}
                aria-label={`Chapter ${i + 1} of ${chapters.length}: ${chapter.name}, ${chapter.sub}`}
              >
                <span className="toc-circle" aria-hidden="true">{i + 1}</span>
                <span className="toc-name">
                  {chapter.name}<span>{chapter.sub}</span>
                </span>
                <span className="toc-fraction" aria-hidden="true">
                  {i === chapters.length - 1 ? (
                    <span className="number-7-toc">{chapter.fraction}</span>
                  ) : (
                    chapter.fraction
                  )}{" "}
                  / ⑦
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="toc-begin">
          Each element has its own page. Space for notes included. Begin
        </p>
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import en from "../../data/en.json";
import tw from "../../data/tw.json";

const englishSpecialFiles = {
  1: "Main.png",
  2: "Breach.png",
  3: "Images.png",
  4: "Threats.png"
};

const actSources = {
  dataProtection: {
    number: "843",
    url: "https://dpc.gov.gh/documents/9/Data-Protection-Act-2012-Act-843.pdf"
  },
  cybersecurity: {
    number: "1038",
    url: "https://dpc.gov.gh/documents/12/Cybersecurity-Act-2020-Act-1038_2.pdf"
  }
};

function getFlyerFile(language, day) {
  const number = String(day).padStart(2, "0");
  if (language === "tw") return `Twi${number}.png`;
  return englishSpecialFiles[day] || `Day${number}.png`;
}

function cleanEnglish(text) {
  return text.replaceAll("\u00e2\u20ac\u2122", "\u2019");
}

export default function Laws() {
  const [language, setLanguage] = useState("en");
  const [query, setQuery] = useState("");
  const laws = language === "en" ? en : tw;
  const normalizedQuery = query.trim().toLowerCase();
  const visibleLaws = laws.filter(law => (
    `${law.day} ${law.sec} ${law.title} ${law.text} ${law.tip}`
      .toLowerCase()
      .includes(normalizedQuery)
  ));

  return (
    <div className="laws-page">
      <section className="laws-hero">
        <div className="laws-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> CYBERCLAUSE · GHANA</p>
          <h1>Unwrap the Law</h1>
          <p>Clear, practical guidance for your digital life. Explore the original law flyers in English or Twi.</p>
        </div>
        <div className="laws-hero-stamp" aria-label="30 laws in two languages">
          <strong>30</strong>
          <span>laws</span>
          <small>English + Twi</small>
        </div>
      </section>

      <section className="laws-library" aria-label="Law flyer library">
        <div className="laws-controls">
          <div className="law-language-switch" role="group" aria-label="Choose flyer language">
            <button
              type="button"
              className={language === "en" ? "is-selected" : ""}
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              English
            </button>
            <button
              type="button"
              className={language === "tw" ? "is-selected" : ""}
              aria-pressed={language === "tw"}
              onClick={() => setLanguage("tw")}
            >
              Twi
            </button>
          </div>
          <label className="law-search">
            <span className="visually-hidden">Search laws</span>
            <input
              type="search"
              placeholder="Search by topic, section or day"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
            <span className="law-search-icon" aria-hidden="true">⌕</span>
          </label>
        </div>

        <section className="law-sources" aria-labelledby="law-sources-title">
          <div className="law-sources-copy">
            <p className="law-source-kicker">GO TO THE SOURCE</p>
            <h2 id="law-sources-title">Want to read the actual law?</h2>
            <p>These flyers are plain-language guides. Read the official Acts from Ghana's Data Protection Commission.</p>
          </div>
          <div className="law-source-links">
            <a href={actSources.dataProtection.url} target="_blank" rel="noopener noreferrer">
              <span>DATA PROTECTION</span>
              <strong>Act 843 <span aria-hidden="true">↗</span></strong>
            </a>
            <a href={actSources.cybersecurity.url} target="_blank" rel="noopener noreferrer">
              <span>CYBERSECURITY</span>
              <strong>Act 1038 <span aria-hidden="true">↗</span></strong>
            </a>
          </div>
        </section>

        <div className="law-results-line">
          <p role="status">{visibleLaws.length} {language === "en" ? "English" : "Twi"} flyers</p>
          <span>Select a flyer to view it full size</span>
        </div>

        {visibleLaws.length > 0 ? (
          <div className="law-grid">
            {visibleLaws.map(law => {
              const day = String(law.day).padStart(2, "0");
              const title = language === "en" ? cleanEnglish(law.title) : `Twi flyer · Day ${day}`;
              const imageUrl = `/laws/${getFlyerFile(language, law.day)}`;
              const actReference = law.day >= 3 && law.day <= 17
                ? actSources.cybersecurity
                : actSources.dataProtection;
              const imageDescription = language === "en"
                ? `${title} ${law.text} What to do: ${law.tip}`
                : `Original Twi law flyer for day ${day}. Open the flyer to read the full guidance.`;

              return (
                <article className="law-card" key={`${language}-${law.day}`}>
                  <a
                    className="law-flyer-link"
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${title} in a new tab`}
                  >
                    <img
                      className="law-flyer"
                      src={imageUrl}
                      alt={imageDescription}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="law-open-hint">View full flyer <span aria-hidden="true">↗</span></span>
                  </a>
                  <div className="law-card-copy">
                    <div className="law-card-meta">
                      <span>{language === "en" ? `DAY ${day}` : `DA ${day}`}</span>
                      <span>{law.sec}</span>
                    </div>
                    <h2>{title}</h2>
                    {language === "en" ? (
                      <>
                        <p>{cleanEnglish(law.text)}</p>
                        <p className="law-card-tip"><strong>Keep in mind:</strong> {cleanEnglish(law.tip)}</p>
                      </>
                    ) : (
                      <p className="law-twi-caption">Original Twi guidance in the flyer above.</p>
                    )}
                    <a className="law-actual-act" href={actReference.url} target="_blank" rel="noopener noreferrer">
                      Read full Act {actReference.number} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="law-empty">
            <h2>No matching laws</h2>
            <p>Try a different search, or clear the search to browse all 30 flyers.</p>
            <button type="button" onClick={() => setQuery("")}>Clear search</button>
          </div>
        )}
      </section>
    </div>
  );
}

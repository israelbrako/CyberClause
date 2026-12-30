"use client";

import { useState } from "react";

const questions = [
  {
    text: "A text says you received MoMo by mistake and pressures you to send it back immediately.",
    scam: true,
    why: "Pause. Check your actual balance and contact your provider through its official channel."
  },
  {
    text: "Someone claiming to be customer care asks you to tell them your MoMo PIN.",
    scam: true,
    why: "Your PIN is private. A real support agent should never ask you to reveal it."
  },
  {
    text: "You turn on two-step verification from the official settings inside your messaging app.",
    scam: false,
    why: "That extra check can help protect your account from being taken over."
  },
  {
    text: "A friend messages urgently asking you to forward the six-digit code that just arrived on your phone.",
    scam: true,
    why: "Never share a sign-in code. Contact your friend another way; their account may be compromised."
  },
  {
    text: "Your phone offers a security update through its built-in settings.",
    scam: false,
    why: "Installing updates from your device settings helps fix known security problems."
  },
  {
    text: "A recruiter promises a job but asks you to pay a processing fee before an interview.",
    scam: true,
    why: "Unexpected upfront fees are a warning sign. Verify the employer using trusted contact details."
  }
];

function ScamSpotter() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState(null);
  const complete = questionIndex >= questions.length;

  function chooseAnswer(choice) {
    if (answer !== null) return;
    setAnswer(choice);
    if (choice === questions[questionIndex].scam) setScore(current => current + 1);
  }

  function nextQuestion() {
    setAnswer(null);
    setQuestionIndex(current => current + 1);
  }

  function restart() {
    setQuestionIndex(0);
    setScore(0);
    setAnswer(null);
  }

  if (complete) {
    const message = score === questions.length
      ? "Flawless spotting. You know when to pause and check."
      : score >= 4
        ? "Nice work. A careful pause can stop a scam in its tracks."
        : "Good practice. Take your time, and verify unexpected requests.";

    return (
      <section className="game-card scam-game" aria-labelledby="scam-title">
        <p className="game-kicker"><span aria-hidden="true">🎯</span> CHALLENGE 01 · SCAM SPOTTER</p>
        <div className="game-finish-icon" aria-hidden="true">✦</div>
        <h2 id="scam-title">Round complete!</h2>
        <p className="game-score"><strong>{score}</strong><span> / {questions.length} correct</span></p>
        <p>{message}</p>
        <button className="game-primary" type="button" onClick={restart}>Play again <span aria-hidden="true">↻</span></button>
      </section>
    );
  }

  const currentQuestion = questions[questionIndex];
  const isCorrect = answer === currentQuestion.scam;
  const progress = Math.round(((questionIndex + (answer === null ? 0 : 1)) / questions.length) * 100);

  return (
    <section className="game-card scam-game" aria-labelledby="scam-title">
      <p className="game-kicker"><span aria-hidden="true">🎯</span> CHALLENGE 01 · SCAM SPOTTER</p>
      <div className="game-progress-row">
        <span>Question {questionIndex + 1} of {questions.length}</span>
        <span>{score} points</span>
      </div>
      <div className="game-progress" role="progressbar" aria-label="Round progress" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <span style={{ width: `${progress}%` }} />
      </div>
      <h2 id="scam-title">Scam or safe?</h2>
      <p className="game-scenario">{currentQuestion.text}</p>

      <div className="game-choices">
        <button
          className={`game-choice${answer === true ? (currentQuestion.scam ? " is-correct" : " is-incorrect") : ""}`}
          type="button"
          disabled={answer !== null}
          onClick={() => chooseAnswer(true)}
        >
          <span aria-hidden="true">🚩</span> Scam
        </button>
        <button
          className={`game-choice${answer === false ? (!currentQuestion.scam ? " is-correct" : " is-incorrect") : ""}`}
          type="button"
          disabled={answer !== null}
          onClick={() => chooseAnswer(false)}
        >
          <span aria-hidden="true">🛡️</span> Safe
        </button>
      </div>

      {answer !== null && (
        <div className={`game-feedback${isCorrect ? " is-correct" : " is-incorrect"}`} role="status">
          <strong>{isCorrect ? "You got it!" : "Not quite — good practice."}</strong>
          <p>{currentQuestion.why}</p>
          <button className="game-primary" type="button" onClick={nextQuestion}>
            {questionIndex === questions.length - 1 ? "See my score" : "Next scenario"}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </section>
  );
}

function PassphrasePractice() {
  const [passphrase, setPassphrase] = useState("");
  const value = passphrase.trim();
  const words = value ? value.split(/\s+/).filter(Boolean) : [];
  const checks = [
    ["Use at least 14 characters", value.length >= 14],
    ["Try three or more words", words.length >= 3],
    ["Avoid common patterns", !/(password|123456|qwerty)/i.test(value)]
  ];
  const score = checks.filter(([, passed]) => passed).length;
  const progressLabel = score === 3 ? "Practice checklist complete" : score === 2 ? "Good progress" : score === 1 ? "Nice start" : "Give it a try";

  return (
    <section className="game-card phrase-game" aria-labelledby="phrase-title">
      <p className="game-kicker"><span aria-hidden="true">🔐</span> CHALLENGE 02 · PASSPHRASE BUILDER</p>
      <h2 id="phrase-title">Build a passphrase</h2>
      <p>Make up a pretend phrase and see how it does against this quick checklist.</p>
      <label className="phrase-input-label" htmlFor="practice-passphrase">Your practice phrase</label>
      <input
        id="practice-passphrase"
        className="phrase-input"
        type="text"
        autoComplete="off"
        spellCheck="false"
        placeholder="Try a pretend phrase"
        value={passphrase}
        onChange={event => setPassphrase(event.target.value)}
      />
      <div className="phrase-strength">
        <div className="phrase-meter" role="progressbar" aria-label="Passphrase checklist" aria-valuenow={score} aria-valuemin="0" aria-valuemax="3">
          <span style={{ width: `${(score / checks.length) * 100}%` }} />
        </div>
        <span>{progressLabel}</span>
      </div>
      <ul className="phrase-checks">
        {checks.map(([label, passed]) => (
          <li key={label} className={passed ? "is-passed" : ""}>
            <span aria-hidden="true">{passed ? "✓" : "○"}</span>{label}
          </li>
        ))}
      </ul>
      <p className="game-privacy-note">Practice only—don't enter a real password. This stays in your browser and isn't saved.</p>
    </section>
  );
}

export default function Games() {
  return (
    <div className="games-page">
      <section className="games-hero">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> LEARN BY PLAYING</p>
          <h1>Small games.<br /><em>Smarter moves.</em></h1>
          <p>Try a quick challenge, pick up a safety tip, and see how many points you can earn.</p>
        </div>
        <div className="games-hero-art" aria-hidden="true">
          <span className="game-orbit game-orbit-one" />
          <span className="game-orbit game-orbit-two" />
          <span className="game-hero-emoji">🎮</span>
          <span className="game-hero-star">✦</span>
        </div>
      </section>
      <div className="games-section-heading">
        <div>
          <p className="game-section-kicker">PICK A CHALLENGE</p>
          <h2>Ready, set, safer.</h2>
        </div>
        <span className="games-count">2 quick games · Play at your own pace</span>
      </div>
      <div className="games-grid">
        <ScamSpotter />
        <PassphrasePractice />
      </div>
    </div>
  );
}

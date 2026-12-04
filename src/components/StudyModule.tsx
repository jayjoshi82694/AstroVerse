import { Check, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { StudyTopic } from "../data/academy";

export default function StudyModule({ topic, simple, complete, onComplete }: { topic: StudyTopic; simple: boolean; complete: boolean; onComplete: () => void }) {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <article className={complete ? "study-module complete" : "study-module"}>
      <button className="module-heading" onClick={() => setOpen(!open)}>
        <span>{complete ? <Check /> : String(topic.title.split(" ")[0]).padStart(2, "0")}</span>
        <div><small>LEARNING MODULE</small><h2>{topic.title}</h2><p>{simple ? topic.remember : topic.summary}</p></div>
        {open ? <ChevronUp /> : <ChevronDown />}
      </button>
      {open && <div className="module-content">
        <section><small>IMPORTANT DEFINITION</small><p>{topic.definition}</p></section>
        <section><small>KEY FACTS</small><ul>{topic.keyFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul></section>
        {topic.formula && <section className="formula"><small>FORMULA</small><strong>{topic.formula}</strong></section>}
        <section><small>STEP-BY-STEP EXAMPLE</small><p>{topic.example}</p></section>
        <aside><strong>Remember this</strong><p>{topic.remember}</p></aside>
        <div className="module-quiz">
          <small>QUICK CHECK</small><h3>{topic.question.text}</h3>
          <div>{topic.question.answers.map((answer, index) => <button className={choice === null ? "" : index === topic.question.correct ? "correct" : choice === index ? "wrong" : ""} onClick={() => setChoice(index)} key={answer}>{answer}</button>)}</div>
          {choice !== null && <p>{topic.question.explanation}</p>}
          {choice === topic.question.correct && !complete && <button className="complete-button" onClick={onComplete}><Check /> Mark topic complete</button>}
          {choice !== null && choice !== topic.question.correct && <button className="retry-button" onClick={() => setChoice(null)}><RotateCcw /> Try again</button>}
        </div>
      </div>}
    </article>
  );
}

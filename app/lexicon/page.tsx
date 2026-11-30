import type { Metadata } from "next";
import { getStudentLexicon, getWordList } from "@/lib/content";
import { LexiconSearch } from "@/components/LexiconSearch";

export const metadata: Metadata = { title: "Course Lexicon" };

export default function Lexicon() {
  const lex = getStudentLexicon();
  const replaced = getWordList().filter((t) => t.status === "replace").sort((a, b) => a.term.localeCompare(b.term));
  return (
    <>
      <p className="kicker">Version {lex.version} · {lex.date}</p>
      <h1 className="page-title" style={{ marginTop: 0 }}>{lex.title}</h1>
      <div className="prose">
        {lex.intro.map((p, i) => <p key={i}>{p}</p>)}
        <h2>How to use the exploration prompts</h2>
        <p>Each term ends with prompts you can paste into an AI tool. Replace anything in [square brackets] with your own material.</p>
        <ol>{lex.howToExplore.map((p, i) => <li key={i}>{p}</li>)}</ol>
        <h2>Questions about this lexicon</h2>
        <dl>{lex.generalFaq.map((f) => <div key={f.q}><dt><strong>{f.q}</strong></dt><dd style={{ margin: "0 0 0.8em" }}>{f.a}</dd></div>)}</dl>
      </div>

      <h2>Terms</h2>
      <LexiconSearch entries={lex.entries} />

      <h2 id="elsewhere">If you see this word elsewhere</h2>
      <p className="prose">Articles about AI use many technical labels. This course uses plainer words for these:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th scope="col">You may see</th><th scope="col">In this course we say</th></tr></thead>
          <tbody>{replaced.map((t) => <tr key={t.id}><td>{t.term}</td><td>{t.plain}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>Changelog</h2>
      <ul>{lex.changelog.map((c) => <li key={c.version}><strong>{c.version}</strong> ({c.date}): {c.summary}</li>)}</ul>
    </>
  );
}

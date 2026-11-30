// One React component per slide type in slides.json, mirroring scripts/build_slides.js:
// same types, same fields, same palette, same four-block indicator. Keep the two in sync (CLAUDE.md).
import type { Block, Course, Slide as SlideData } from "@/lib/content";

type Ctx = { course: Course; week: number; blocks: Block[]; index: number; total: number };
type S = SlideData & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

function BlockIndicator({ block, ctx }: { block?: number; ctx: Ctx }) {
  if (!block) return null;
  const b = ctx.blocks.find((x) => x.block === block);
  return (
    <div className="s-blocks" aria-label={b ? `Part ${block} of 4: ${b.short ?? b.name}, ${b.start}–${b.end}` : undefined}>
      <div className="s-pills" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <span key={n} className={n === block ? "on" : ""}>{n}</span>)}
      </div>
      {b && <div className="s-time pt" style={{ "--pt": 10 } as React.CSSProperties} aria-hidden="true">{b.start}–{b.end} · {b.short ?? b.name}</div>}
    </div>
  );
}

function Frame({ s, ctx, children, heading = true }: { s: S; ctx: Ctx; children: React.ReactNode; heading?: boolean }) {
  const title = (s.heading ?? s.title) as string | undefined;
  return (
    <div className="s-frame">
      <div className="s-head">
        {heading && title ? <h3 className="s-title pt" style={{ "--pt": 28 } as React.CSSProperties}>{title}</h3> : <span />}
        <BlockIndicator block={s.block} ctx={ctx} />
      </div>
      <div className="s-body">{children}</div>
      <div className="s-foot pt" style={{ "--pt": 10 } as React.CSSProperties}>
        <span>{ctx.course.shortTitle} · Week {ctx.week} · Edition {ctx.course.edition}</span>
        <span>{ctx.index + 1}</span>
      </div>
    </div>
  );
}

const pt = (n: number) => ({ "--pt": n }) as React.CSSProperties;
const Dot = ({ n, dark }: { n: number; dark?: boolean }) => <span className={`s-dot${dark ? " dark" : ""}`} aria-hidden="true">{n}</span>;

const R: Record<string, (s: S, ctx: Ctx) => React.ReactNode> = {
  title: (s, ctx) => (
    <div className="s-frame s-dark">
      <div className="s-title-block">
        <p className="s-kicker pt" style={pt(16)}>{s.kicker}</p>
        <h3 className="s-big pt" style={pt(46)}>{s.title}</h3>
        <p className="s-sub pt" style={pt(24)}>{s.subtitle}</p>
      </div>
      <ol className="s-agenda pt" style={pt(11)}>
        {ctx.blocks.slice(0, 4).map((b) => <li key={b.block}><b>{b.start}</b> {b.name}</li>)}
      </ol>
      <p className="s-inst pt" style={pt(10)}>{ctx.course.title}<br />{ctx.course.institution}</p>
    </div>
  ),

  statement: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <div className="s-panel s-statement">
        <span className="s-quote" aria-hidden="true">“</span>
        <p className="s-stmt pt" style={pt(30)}>{s.text}</p>
        {s.caption && <p className="s-caption pt" style={pt(16)}>{s.caption}</p>}
      </div>
    </Frame>
  ),

  arc: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <div className="s-arc">
        {ctx.course.modules.map((m) => {
          const cur = m.weeks.includes(ctx.week);
          return (
            <div key={m.id} className={`s-mod${cur ? " cur" : ""}`}>
              <p className="s-modno pt" style={pt(11)}>Module {m.id}</p>
              <p className="s-modtitle pt" style={pt(14)}>{m.title}</p>
              <ul className="pt" style={pt(11)}>
                {m.weeks.map((wk) => {
                  const info = ctx.course.weeks.find((w) => w.week === wk);
                  return <li key={wk} className={wk === ctx.week ? "here" : ""}>W{wk} {info?.shortTitle}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Frame>
  ),

  terms: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <dl className={`s-terms${s.items.length === 4 ? " grid2" : ""}`}>
        {s.items.map((it: { term: string; def: string }) => (
          <div key={it.term} className="s-panel">
            <dt className="pt" style={pt(16)}>{it.term}</dt>
            <dd className="pt" style={pt(14)}>{it.def}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  ),

  table: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <div className="s-tablewrap">
        <table className="s-table pt" style={pt(14)}>
          <thead><tr>{s.columns.map((c: string) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {s.rows.map((r: string[], i: number) => (
              <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  ),

  "lab-setup": (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <blockquote className="s-panel s-labquote pt" style={pt(22)}>{s.quote}</blockquote>
      <ol className="s-steps pt" style={pt(15)}>
        {s.steps.map((st: string, i: number) => <li key={i}><Dot n={i + 1} />{st}</li>)}
      </ol>
    </Frame>
  ),

  case: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <div className="s-casehead">
        <span className="s-label pt" style={pt(12)}>{s.label}</span>
        {s.context && <p className="s-context pt" style={pt(14)}>{s.context}</p>}
      </div>
      <dl className="s-panel s-turns pt" style={pt(14)}>
        {s.turns.map((t: { who: string; text: string }, i: number) => (
          <div key={i}><dt>{t.who}</dt><dd>{t.text}</dd></div>
        ))}
      </dl>
    </Frame>
  ),

  prompts: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <ol className="s-rows pt" style={pt(15)}>
        {s.items.map((it: string, i: number) => <li key={i} className="s-panel"><Dot n={i + 1} /><span>{it}</span></li>)}
      </ol>
    </Frame>
  ),

  checklist: (s, ctx) => (
    <Frame s={{ ...s, heading: s.blank ? "Build the checklist together" : s.heading }} ctx={ctx}>
      <ol className={`s-check${s.blank ? " blank" : ""}`}>
        {s.items.map((it: { name: string; question: string }, i: number) => (
          <li key={i} className="s-panel">
            <Dot n={i + 1} dark={!!s.blank} />
            {s.blank ? <span className="sr-only">Item {i + 1}: to build in class</span> : (
              <div>
                <p className="s-checkname pt" style={pt(16)}>{it.name}</p>
                <p className="pt" style={pt(14)}>{it.question}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </Frame>
  ),

  exit: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <p className="s-intro pt" style={pt(16)}>{s.intro}</p>
      <ol className="s-rows s-exit">
        {s.items.map((it: { label: string; prompt: string }, i: number) => (
          <li key={i} className="s-panel">
            <Dot n={i + 1} />
            <span className="s-exitlabel pt" style={pt(16)}>{it.label}</span>
            <span className="pt" style={pt(15)}>{it.prompt}</span>
          </li>
        ))}
      </ol>
    </Frame>
  ),

  bridge: (s, ctx) => (
    <Frame s={{ ...s, heading: undefined, title: undefined }} ctx={ctx} heading={false}>
      <p className="s-bridgelabel pt" style={pt(16)}>{s.label}</p>
      <p className="s-bridge pt" style={pt(28)}>{s.text}</p>
      {s.next && <p className="s-next pt" style={pt(18)}><span aria-hidden="true">→ </span>{s.next}</p>}
    </Frame>
  ),

  sources: (s, ctx) => (
    <Frame s={s} ctx={ctx}>
      <ul className="s-sources pt" style={pt(14)}>
        {s.items.map((t: string, i: number) => <li key={i}>{t}</li>)}
      </ul>
    </Frame>
  ),
};

export const SLIDE_TYPES = Object.keys(R);

export function SlideView({ slide, ctx }: { slide: SlideData; ctx: Ctx }) {
  const render = R[slide.type];
  if (!render) throw new Error(`Unknown slide type: ${slide.type}`);
  return <div className={`slide slide--${slide.type}`}>{render(slide as S, ctx)}</div>;
}
export type { Ctx as SlideCtx };

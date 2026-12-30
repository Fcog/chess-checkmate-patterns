import { Fragment, type ReactNode } from 'react';
import { formatLine } from '../../lib/helpers';
import { motifPath, motifsOf, taskLabel, type Motif } from '../../lib/motifs';
import { site } from '../../lib/site';
import { topicById } from '../../lib/topics';
import { LineViewer } from './LineViewer';
import { ShareButton } from './ShareButton';

export type Props = {
  motif: Motif;
  played: string[];
  feedback: ReactNode;
  showHint: boolean;
  isDone: boolean;
};

export function MotifInfo({ motif, played, feedback, showHint, isDone }: Props) {
  const task = taskLabel(motif);
  const list = motifsOf(motif.topic);
  const index = list.findIndex((m) => m.id === motif.id);
  const prev = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  const related = list.filter((m) => m.group === motif.group && m.id !== motif.id);
  return (
    <aside className="info">
      <h1>{motif.name}</h1>
      <p className="meta">
        {motif.group} · {task}
      </p>
      <div aria-live="polite">{feedback}</div>
      {played.length > 0 && <p className="line">{formatLine(motif.fen, played)}</p>}
      {(showHint || isDone) && <p className="hint">{motif.hint}</p>}
      <ShareButton
        label="Share"
        path={motifPath(motif)}
        title={`${motif.name} – ${site.name}`}
        text={`Learn the ${motif.name.toLowerCase()} — a ${topicById(motif.topic).noun} (${task.toLowerCase()}).`}
      />

      <div className="about">
        <p>{motif.intro}</p>
        <h2>The idea in this exercise</h2>
        <p>{motif.idea}</p>

        {motif.sections?.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.examples?.map((example) => (
              <Fragment key={example.caption}>
                <p className="example-caption">{example.caption}</p>
                <LineViewer fen={example.fen} moves={example.moves} label={example.caption} />
              </Fragment>
            ))}
          </section>
        ))}

        {related.length > 0 && (
          <>
            <h2>More {motif.group.toLowerCase()}</h2>
            <ul className="link-list">
              {related.map((m) => (
                <li key={m.id}>
                  <a href={motifPath(m)}>{m.name}</a>
                </li>
              ))}
            </ul>
          </>
        )}

        {list.length > 1 && (
          <nav className="pager" aria-label="Motif navigation">
            <a href={motifPath(prev)} rel="prev">
              ← {prev.name}
            </a>
            <a href={motifPath(next)} rel="next">
              {next.name} →
            </a>
          </nav>
        )}
      </div>
    </aside>
  );
}

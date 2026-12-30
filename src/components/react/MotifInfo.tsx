import { Fragment, type ReactNode } from 'react';
import { formatLine } from '../../lib/helpers';
import { motifPath, taskLabel, type Motif } from '../../lib/motifs';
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
      </div>
    </aside>
  );
}

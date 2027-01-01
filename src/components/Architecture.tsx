import { useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, Box, BrainCircuit, ChartColumn, ChevronLeft, ChevronRight,
  CircleCheck, Clock, Cloud, Coins, Database, FileText, GitBranch, History,
  Image as ImageIcon, Layers, Link2, ListOrdered, MessageSquare, Network,
  Newspaper, QrCode, Search, Send, Server, ShieldCheck, ShoppingCart, Upload,
  Users, Workflow,
} from 'lucide-react';
import { diagrams } from '../data/architecture';
import type { Project } from '../constants';
import './architecture.css';

export const symbols = {
  chat: MessageSquare, branch: GitBranch, database: Database, search: Search, brain: BrainCircuit,
  check: CircleCheck, upload: Upload, shield: ShieldCheck, file: FileText, layers: Layers,
  network: Network, server: Server, box: Box, chart: ChartColumn, send: Send, history: History,
  news: Newspaper, clock: Clock, users: Users, cloud: Cloud, cart: ShoppingCart, coins: Coins,
  link: Link2, qr: QrCode,
};

const number = (n: number) => String(n + 1).padStart(2, '0');

export function Architecture({ project }: {project: Project}) {
  const flows = diagrams[project.id];
  const [flowIndex, setFlowIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [screen, setScreen] = useState(false);
  const flow = flows[flowIndex];
  const [, title, , note] = flow.steps[stepIndex];
  const caption = useRef<HTMLDivElement>(null);
  function selectStep(index: number) {
    setStepIndex(index);
    // Reveal the explanation on short displays, without moving an already visible diagram.
    requestAnimationFrame(() => {
      const panel = caption.current;
      if (panel && panel.getBoundingClientRect().bottom > window.innerHeight) {
        panel.scrollIntoView({block: 'nearest', behavior: 'auto'});
      }
    });
  }
  const hasScreen = !project.diagramPreview;

  return (
    <section className="architecture" aria-label={project.title + ' architecture'}>
      <div className="diagram-top">
        <h2><Workflow size={18} aria-hidden="true" />{screen ? 'Interface' : 'Architecture'}</h2>
        {hasScreen && (
          <button type="button" className="view-switch" onClick={() => setScreen(!screen)}>
            {screen ? <Workflow size={16} aria-hidden="true" /> : <ImageIcon size={16} aria-hidden="true" />}
            {screen ? 'Diagram' : 'Screenshot'}
          </button>
        )}
      </div>
      {screen ? (
        <img className="diagram-screen" src={project.image} alt={project.title + ' interface'} />
      ) : (
        <>
          <div className="flow-options" role="group" aria-label="Choose a workflow">
            {flows.map(({name}, index) => (
              <button key={name} type="button" aria-pressed={index === flowIndex}
                onClick={() => { setFlowIndex(index); setStepIndex(0); }}>
                {name}
              </button>
            ))}
          </div>
          <ol className="flow-map" aria-label={flow.name + ' steps'}>
            {flow.steps.map(([icon, label, tool], index) => {
              const Icon = symbols[icon];
              return (
                <li key={index} className="flow-stop" data-selected={index === stepIndex}>
                  <button type="button" aria-pressed={index === stepIndex} aria-controls="flow-description"
                    onClick={() => selectStep(index)}>
                    <span className="stop-heading">
                      <span className="stop-icon"><Icon aria-hidden="true" size={19} strokeWidth={1.7} /></span>
                      <span className="stop-number">{number(index)}</span>
                    </span>
                    <span className="stop-label">{label}</span>
                    <span className="stop-tool">{tool}</span>
                  </button>
                  {index !== flow.steps.length - 1 && <span className="flow-connector" aria-hidden="true"><ArrowRight size={15} /></span>}
                </li>
              );
            })}
          </ol>
          <div className="flow-caption" ref={caption}>
            <div id="flow-description" aria-live="polite" aria-atomic="true">
              <h3><span>{number(stepIndex)} / 06</span>{title}</h3>
              <p key={flow.name + stepIndex}>{note}</p>
            </div>
            <div className="flow-controls" role="group" aria-label="Navigate steps">
              <button aria-label="Previous step" type="button" disabled={stepIndex === 0} onClick={() => setStepIndex(stepIndex - 1)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button aria-label="Next step" type="button" disabled={stepIndex === flow.steps.length - 1} onClick={() => setStepIndex(stepIndex + 1)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}
      <details className="flow-text">
        <summary><ListOrdered size={16} aria-hidden="true" />Read all workflows<ChevronRight size={15} aria-hidden="true" /></summary>
        {flows.map(({name, steps}) => (
          <section key={name}>
            <h3><BookOpen size={16} aria-hidden="true" />{name}</h3>
            <ol>
              {steps.map(([,label,tool,description]) => (
                <li key={label}><strong>{label}</strong> <span>· {tool}</span><p>{description}</p></li>
              ))}
            </ol>
          </section>
        ))}
      </details>
    </section>
  );
}

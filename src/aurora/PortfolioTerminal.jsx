import { useEffect, useId, useRef, useState } from 'react';
import { CornerDownLeft, Terminal } from 'lucide-react';
import { systems } from './architecture';
import { experience, skills } from './content';

const commands = [
  ['help', 'List available commands'],
  ['whoami', 'Current role and location'],
  ['impact', 'Results from work and projects'],
  ['projects', 'Explore selected projects'],
  ['stack', 'Languages, platforms and tools'],
  ['contact', 'Email and professional profiles'],
  ['resume', 'Print or save the résumé'],
  ['clear', 'Clear terminal output'],
];
const shortcuts = ['impact', 'projects', 'stack', 'contact'];

function Profile() {
  return (
    <p>
      <strong>Aashish Ravidas</strong>
      <br />
      {experience[0].role} at {experience[0].employer}, Mumbai.
    </p>
  );
}

function CommandOutput({ command, email, github, linkedin }) {
  switch (command) {
    case 'help':
      return (
        <dl className="terminal-list">
          {commands.map(([name, description]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      );
    case 'whoami':
    case 'about':
      return (
        <>
          <Profile />
          <a href="#experience">Explore my work at HCLTech</a>
        </>
      );
    case 'impact':
      return (
        <ul className="terminal-links">
          <li>
            <a href="#experience-integration">80% lower work-order API response time</a>
          </li>
          <li>
            <a href="#matching-engine">Order matching in under 1 ms</a>
          </li>
          <li>
            <a href="#medical-platform">1,000+ active users on the medical platform</a>
          </li>
        </ul>
      );
    case 'projects':
    case 'work':
      return (
        <ul className="terminal-links">
          {systems.map((system) => (
            <li key={system.id}>
              <a href={'#' + system.id}>{system.name}</a>
            </li>
          ))}
        </ul>
      );
    case 'stack':
    case 'skills':
      return (
        <dl className="terminal-list">
          {skills.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      );
    case 'connect':
    case 'contact':
      return (
        <ul className="terminal-links">
          <li>
            <a href={'mailto:' + email}>{email}</a>
          </li>
          <li>
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      );
    case 'resume':
    case 'résumé':
      return (
        <button className="terminal-inline-button" type="button" onClick={() => window.print()}>
          Print or save as PDF
        </button>
      );
    default:
      return (
        <p>
          Unknown command. Type <code>help</code> to see what’s available.
        </p>
      );
  }
}

export default function PortfolioTerminal({ email, github, linkedin }) {
  const titleId = useId();
  const [entries, setEntries] = useState([]);
  const [input, setInput] = useState('');
  const [showIntro, setShowIntro] = useState(true);
  const log = useRef(null);
  const sequence = useRef(0);
  const history = useRef([]);
  const historyIndex = useRef(0);
  const draft = useRef('');

  useEffect(() => {
    log.current.scrollTop = entries.length ? log.current.lastElementChild.offsetTop : 0;
  }, [entries]);

  function run(value) {
    const command = value.trim().toLowerCase();
    if (!command) return;
    history.current = [...history.current.slice(-49), command];
    historyIndex.current = history.current.length;
    draft.current = '';
    setInput('');
    if (command === 'clear') {
      setShowIntro(false);
      setEntries([]);
      return;
    }
    const entry = { id: sequence.current++, command };
    setEntries((previous) => [...previous.slice(-11), entry]);
  }

  function recall(event) {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key) || !history.current.length) return;
    event.preventDefault();
    const end = history.current.length;
    if (historyIndex.current === end) draft.current = input;
    const direction = event.key === 'ArrowUp' ? -1 : 1;
    const next = Math.min(end, Math.max(0, historyIndex.current + direction));
    historyIndex.current = next;
    setInput(next === end ? draft.current : history.current[next]);
  }

  return (
    <section className="portfolio-terminal" aria-labelledby={titleId}>
      <header className="terminal-bar">
        <Terminal size={18} aria-hidden="true" />
        <h2 id={titleId}>
          <span className="visually-hidden">Portfolio terminal</span>
          <span aria-hidden="true">aashish@dev — zsh</span>
        </h2>
      </header>
      <div className="terminal-output" ref={log} role="log" aria-label="Terminal output" tabIndex={0}>
        {showIntro && (
          <div className="terminal-entry intro-log">
            <p className="terminal-command">
              <span aria-hidden="true">~ $ </span>whoami
            </p>
            <Profile />
            <p className="terminal-command">
              <span aria-hidden="true">~ $ </span>stack
            </p>
            <p className="sample-stack">Java · Spring Boot · Kafka · Redis · AWS</p>
            <p className="terminal-guide">
              Type <code>impact</code> for results or <code>help</code> for more.
            </p>
          </div>
        )}
        {entries.map(({ id, command }) => (
          <div className="terminal-entry" key={id}>
            <p className="terminal-command">
              <span aria-hidden="true">~ $ </span>
              {command}
            </p>
            <CommandOutput command={command} email={email} github={github} linkedin={linkedin} />
          </div>
        ))}
      </div>
      <form
        className="terminal-form"
        onSubmit={(event) => {
          event.preventDefault();
          run(input);
        }}
      >
        <span aria-hidden="true">~ $</span>
        <input
          aria-label="Terminal command"
          placeholder="Enter a command"
          maxLength={64}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={recall}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
        />
        <button type="submit" aria-label="Run">
          Run <CornerDownLeft size={15} />
        </button>
      </form>
      <div className="terminal-shortcuts" role="group" aria-label="Command shortcuts">
        {shortcuts.map((command) => (
          <button key={command} type="button" onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>
    </section>
  );
}

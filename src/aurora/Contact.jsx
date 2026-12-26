import { useEffect, useRef, useState } from 'react';
import Socials from './Socials';

const channels = {
  github: ['GitHub', 'https://github.com/Aashish251'],
  linkedin: ['LinkedIn', 'https://linkedin.com/in/aashishravidas'],
  email: ['ashishravidas25@gmail.com', 'mailto:ashishravidas25@gmail.com'],
  phone: ['+91 77150 77104', 'tel:+917715077104'],
};

function channelLink(key) {
  const [name, href] = channels[key];
  return <a key={key} href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">{name}</a>;
}

export default function Contact() {
  const [entries, setEntries] = useState([]);
  const body = useRef(null);
  const [input, setInput] = useState('');
  useEffect(() => { body.current.scrollTop = body.current.scrollHeight; }, [entries]);
  function submit(event) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    setInput('');
    if (command === 'clear') { setEntries([]); return; }
    let answer;
    if (Object.hasOwn(channels, command)) answer = channelLink(command);
    else if (command === 'connect') answer = Object.keys(channels).map(channelLink);
    else if (command === 'help') answer = 'Commands: connect, github, linkedin, email, phone, whoami, clear';
    else if (command === 'whoami') answer = 'Visitor. Type connect to reach Aashish.';
    else answer = 'Unknown command. Type help for available commands.';
    setEntries(previous => [...previous, { command, answer }]);
  }
  return <section id="contact">
    <div className="avail"><i />Available for opportunities</div>
    <h2 className="giant"><span className="row">Let’s build</span><span className="row stroke">something</span><span className="row">great</span></h2>
    <div className="terminal contact-term">
      <div className="term-bar"><i /><i /><i /><span>aashish@contact:~</span></div>
      <div className="term-body" id="cterm-body" ref={body}>
        <p className="term-line on c">Type connect for contact links, or help for commands.</p>
        <div id="cterm-out" role="log">{entries.map(({ command, answer }, index) =>
          <div key={index}><div className="term-line on p">❯ {command}</div><div className="term-line on o">{answer}</div></div>)}</div>
        <form className="cterm-in-row" onSubmit={submit}><span aria-hidden="true">❯</span>
          <input id="cterm-in" aria-label="Contact terminal command" placeholder="type a command…" value={input}
            onChange={event => setInput(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck="false" enterKeyHint="go" />
        </form>
      </div>
    </div>
    <p className="cterm-hint">…or reach out directly</p>
    <Socials />
  </section>;
}

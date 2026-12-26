import { useState } from 'react';
import { achievements, certs, experience, projects, skills } from './content';

const gearPath = 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z';
const skillIcons = {
  cube: <><div className="o3-cb"><i className="f1">&lt;/&gt;</i><i className="f2">{'{}'}</i><i className="f3">fn</i><i className="f4">#</i><i className="f5"></i><i className="f6"></i></div></>,
  stack: <><i className="p1"></i><i className="p2"></i><i className="p3"></i></>,
  radar: <><div className="dish"><div className="beam"></div><span className="blip b1"></span><span className="blip b2"></span></div></>,
  db: <><div className="stk"><i className="d1"></i><i className="d2"></i><i className="d3"></i></div></>,
  gyro: <><i className="g g1"></i><i className="g g2"></i><i className="g g3"></i><span className="core"></span></>,
  gear: <><svg className="big" viewBox="0 0 24 24"><path d={gearPath}/></svg><svg className="small" viewBox="0 0 24 24"><path d={gearPath}/></svg></>,
};

function Heading({ kicker, title, accent }) {
  return <header className="sec-head">
    <div className="sec-kicker">{kicker}</div>
    <h2 className="sec-title">{title} <span className="stroke">{accent}</span></h2>
  </header>;
}

export function Skills() {
  return <section id="skills">
    <Heading kicker="02 / Skills" title="Tech" accent="arsenal" />
    <div className="skills-grid">
      {skills.map((group, index) => <article className="skill-card" key={group.title}>
        <div className="skill-in" data-i={String(index + 1).padStart(2, '0')}>
          <div className="ring-wrap">
            <svg width="110" height="110" aria-hidden="true">
              <circle className="bg" cx="55" cy="55" r="54" />
              <circle className="fg" cx="55" cy="55" r="54" style={{ stroke: 'rgb(' + group.c + ')', strokeDashoffset: 339.292 * (1 - group.pct / 100) }} />
            </svg>
            <div className="pct">{group.pct}%</div>
          </div>
          <div aria-hidden="true" className={'o3 o3-' + group.obj} style={{ '--obj': group.c }}>{skillIcons[group.obj]}</div>
          <h3>{group.title}</h3>
          <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </article>)}
    </div>
  </section>;
}

export function Projects() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return <section id="projects">
    <Heading kicker="03 / Work" title="Selected" accent="projects" />
    <div className="project-gallery">
      <div className="project-index" role="group" aria-label="Choose a project">
        {projects.map((item, index) => <button key={item.title} aria-pressed={index === selected}
          aria-controls="project-detail" onClick={() => setSelected(index)}>
          <span>{item.num}</span>{item.title}
        </button>)}
      </div>
      <article className="h-card" id="project-detail" aria-live="polite">
        <div className="h-card-in">
          <h3>{project.title}</h3>
          <div className="h-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <ul>{project.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          <div className="h-links"><a href={project.gh} target="_blank" rel="noreferrer">
            {project.gh.endsWith('/Aashish251') ? 'GitHub profile' : 'View repository'}
          </a></div>
        </div>
      </article>
    </div>
  </section>;
}

function Technologies({ items }) {
  return <div className="tl-tech">
    <div className="tl-count"><span className="num">{items.length}</span><span>technologies</span></div>
    <div className="tl-chips">{items.map(item => <span className="tl-chip" key={item}>{item}</span>)}</div>
  </div>;
}

export function Experience() {
  return <section id="experience">
    <Heading kicker="04 / Experience" title="Where I’ve" accent="shipped" />
    <div className="tl">{experience.map(job => <article className="tl-item" key={job.role}>
      <h3 className="tl-role">{job.role} · {job.employer}</h3><p className="tl-date">{job.date} · {job.location}</p>
      <Technologies items={job.techs} />
      {job.areas.map(client => <div className="client" key={client.name}>
        <strong>{client.name}</strong>
        <ul>{client.bullets.map(line => <li key={line}>{line}</li>)}</ul>
        <Technologies items={client.techs} />
      </div>)}
    </article>)}</div>
  </section>;
}

export function Recognition() {
  return <section id="achievements">
    <Heading kicker="05 / Recognition" title="Proof of" accent="work" />
    <div className="ach-grid">{achievements.map(item => <div className="ach" key={item.n}>
      <div className="big">{item.n}</div><p>{item.t}</p>
    </div>)}</div>
    <h3 className="cert-title">Certifications</h3>
    <div className="cert-row">{certs.map(cert => <span className="cert-chip" key={cert}>{cert}</span>)}</div>
  </section>;
}

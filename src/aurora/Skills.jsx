import { useState } from 'react';
import {
  ArrowUpRight,
  Braces,
  Boxes,
  CircuitBoard,
  Factory,
  Cloud,
  Code2,
  Database,
  Network,
  Plus,
  Radio,
  Server,
  Wrench,
} from 'lucide-react';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiSpringboot,
  SiPostgresql,
  SiJavascript,
  SiApachekafka,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiNodedotjs,
  SiMysql,
  SiGrafana,
  SiPython,
  SiGit,
  SiPostman,
  SiCplusplus,
  SiExpress,
  SiSwagger,
  SiGithubactions,
  SiMongodb,
  SiHibernate,
} from 'react-icons/si';
import { experience, projects, skills } from './content';

const categoryIcons = [Code2, Server, Radio, Database, Cloud, Factory, Wrench];
const logos = {
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  PostgreSQL: SiPostgresql,
  'Apache Kafka': SiApachekafka,
  'AWS (EKS)': FaAws,
  JavaScript: SiJavascript,
  Redis: SiRedis,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  'Node.js': SiNodedotjs,
  MySQL: SiMysql,
  Grafana: SiGrafana,
  Python: SiPython,
  Git: SiGit,
  Postman: SiPostman,
  'C++': SiCplusplus,
  Express: SiExpress,
  'Swagger / OpenAPI': SiSwagger,
  'CI/CD · GitHub Actions': SiGithubactions,
  MongoDB: SiMongodb,
  'Hibernate / JPA': SiHibernate,
  'REST APIs': Braces,
  Microservices: Boxes,
  WebSocket: Network,
  'Event-Driven Design': Radio,
  'LMAX Disruptor': CircuitBoard,
  'Critical Manufacturing MES': Factory,
  'ISA-95': Boxes,
  'OPC UA': Network,
  'Ignition SCADA': CircuitBoard,
  UaExpert: Wrench,
  'SECS/GEM': Network,
  MQTT: Radio,
  FileRaw: Server,
};
const rings = [
  ['Java', 'Spring Boot', 'PostgreSQL', 'Apache Kafka', 'Redis'],
  ['AWS (EKS)', 'Docker', 'Node.js', 'JavaScript', 'MySQL', 'Kubernetes', 'Grafana'],
];
const sources = [
  ...projects.map((p) => ['project-' + p.num, p.title, [...p.tags, ...p.relatedSkills]]),
  ...experience[0].areas.map((area) => ['experience-' + area.id, area.label, area.techs]),
];
function relatedWork(skill) {
  const matches = sources.filter(([, , tags]) =>
    tags.some((tag) => skill === tag || skill.includes(tag + ' ') || skill.endsWith(' ' + tag)),
  );
  return !matches.length && experience[0].techs.includes(skill) ? [['experience', 'HCLTech']] : matches;
}
function Logo({ name }) {
  const Icon = logos[name] || Code2;
  return <Icon aria-hidden="true" />;
}

function RelatedLinks({ selected, orbit = false }) {
  return (
    <div className={orbit ? 'evidence orbit-links' : 'evidence'} aria-live="polite" key={selected}>
      {relatedWork(selected).map(([id, name]) => (
        <a key={id} href={'#' + id}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}

export default function Skills() {
  const [expanded, setExpanded] = useState([1]);
  const [selected, setSelected] = useState('Spring Boot');
  const [preview, setPreview] = useState('');
  const [fromOrbit, setFromOrbit] = useState(false);
  const all = expanded.length === skills.length;
  function select(item) {
    const group = skills.findIndex((skill) => skill.items.includes(item));
    setFromOrbit(true);
    setExpanded([group]);
    setSelected(item);
  }
  function toggle(index) {
    const open = expanded.includes(index);
    setExpanded(open ? expanded.filter((i) => i !== index) : [...expanded, index]);
    if (open && skills[index].items.includes(selected)) setSelected('');
  }
  return (
    <div id="stack" className="stack-layout">
      <div className="orrery" data-reveal="-1" role="group" aria-label="Featured technologies">
        <div className="orb-core">
          {preview || selected ? (
            <span key={preview || selected}>
              <Logo name={preview || selected} />
              {(preview || selected) === 'Critical Manufacturing MES' ? 'CM-MES' : preview || selected}
            </span>
          ) : (
            <img src="/ar.svg" alt="Aashish Ravidas" />
          )}
        </div>
        {rings.map((ring, i) => (
          <div className={'orbit orbit-' + i} key={i}>
            {ring.map((name, n) => {
              const a = (n / ring.length + i * 0.061) * Math.PI * 2;
              return (
                <button
                  key={name}
                  aria-label={'Explore ' + name}
                  aria-pressed={name === selected}
                  title={name}
                  style={{ left: 50 + Math.sin(a) * 50 + '%', top: 50 - Math.cos(a) * 50 + '%' }}
                  onFocus={() => setPreview(name)}
                  onBlur={() => setPreview('')}
                  onMouseEnter={() => setPreview(name)}
                  onMouseLeave={() => setPreview('')}
                  onClick={() => select(name)}
                >
                  <Logo name={name} />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="skill-list" data-reveal="1">
        {fromOrbit && selected && <RelatedLinks selected={selected} orbit />}
        <div className="skill-intro">
          <p>Select a skill to see where I used it.</p>
          <button
            onClick={() => {
              setExpanded(all ? [] : skills.map((_, i) => i));
              if (all) setSelected('');
            }}
          >
            {all ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
        {skills.map(({ title, items }, i) => {
          const Icon = categoryIcons[i];
          const open = expanded.includes(i);
          return (
            <article className={open ? 'skill-open' : ''} key={title}>
              <h3>
                <button aria-expanded={open} aria-controls={'skills-' + i} onClick={() => toggle(i)}>
                  <Icon size={20} />
                  {title}
                  <Plus size={20} />
                </button>
              </h3>
              <div id={'skills-' + i} className="drawer" inert={!open}>
                <div>
                  <div className="tags">
                    {items.map((item) =>
                      relatedWork(item).length ? (
                        <button
                          key={item}
                          aria-pressed={item === selected}
                          onClick={() => {
                            setFromOrbit(false);
                            setSelected(selected === item ? '' : item);
                          }}
                        >
                          <Logo name={item} />
                          {item}
                        </button>
                      ) : (
                        <span key={item}>
                          <Logo name={item} />
                          {item}
                        </span>
                      ),
                    )}
                  </div>
                  {items.includes(selected) && <RelatedLinks selected={selected} />}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

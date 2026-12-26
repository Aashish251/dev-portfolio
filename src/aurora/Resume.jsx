import { achievements, certs, experience, projects, skills } from './content';

export default function Resume() {
  const paper = achievements.find((item) => item.n === 'IEEE');
  return (
    <article className="print-resume">
      <h1>Aashish Ravidas</h1>
      <p>Backend Engineering · Java, Spring Boot &amp; Industrial Systems · {experience[0].location}</p>
      <p>
        <a href="mailto:ashishravidas25@gmail.com">ashishravidas25@gmail.com</a> ·{' '}
        <a href="https://github.com/Aashish251">github.com/Aashish251</a> ·{' '}
        <a href="https://linkedin.com/in/aashishravidas">linkedin.com/in/aashishravidas</a>
      </p>
      <h2>Experience</h2>
      {experience.map((job) => (
        <div key={job.role}>
          <h3>
            {job.employer} · {job.role} <span>{job.date}</span>
          </h3>
          {job.areas.map((area) => (
            <div key={area.id}>
              <h4>{area.name}</h4>
              <ul>
                {area.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
      <h2>Selected projects</h2>
      {projects.map((project) => (
        <div key={project.title}>
          <h3>
            {project.title} <span className="resume-tools">{project.tags.slice(0, 5).join(' · ')}</span>
          </h3>
          <p>
            {project.bullets[0]} {project.bullets[1]}
          </p>
        </div>
      ))}
      <h2>Technical skills</h2>
      {skills.map((group) => (
        <p key={group.title}>
          <strong>{group.title}</strong> · {group.items.join(', ')}
        </p>
      ))}
      <h2>Education and certifications</h2>
      <p>B.Tech in Electronics &amp; Communication Engineering · MNIT Jaipur · 2019–2023</p>
      <ul>
        {certs.map((cert) => (
          <li key={cert}>{cert}</li>
        ))}
      </ul>
      <h2>Research and recognition</h2>
      <p>
        <strong>IEEE · ICCCNT 2023</strong> · {paper.title}
      </p>
      <p>Ranked 1,148th out of 90,000+ participants in the Innovate India Coding Championship.</p>
    </article>
  );
}

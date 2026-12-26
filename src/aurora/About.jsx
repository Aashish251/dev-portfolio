import mnitLogo from './assets/mnit.png';
import { termLines } from './content';

export default function About() {
  return (
  <section id="about">
    <div className="sec-head">
      <div className="sec-kicker">01 / About</div>
      <h2 className="sec-title"><span className="reveal-line"><span>Behind the</span></span> <span className="reveal-line"><span className="stroke">terminal</span></span></h2>
    </div>
    <div className="grid">
      <div className="about-copy">
        <p>I'm a backend engineer at <b>HCLTech</b>, where I design and ship production systems for global clients like <b>Danfoss</b> and <b>Solventum</b> — from MES/IoT APIs ingesting live plant-floor telemetry to autoscaled microservices on AWS EKS.</p>
        <p>My happy place is the invisible layer: <b>graph traversals, event streams, caching strategies, and pipelines</b> that keep data moving fast and reliably. When things break at 2 AM, I'm the person who wants the page.</p>
        <p>Outside work I'm deep in <b>DSA (500+ problems on LeetCode &amp; GeeksforGeeks)</b> and competitive programming — ranked <b>#1148 of 90K+</b> at the Innovate India Coding Championship. I also co-authored an <b>IEEE paper</b> on multi-objective image segmentation (ICCCNT 2023).</p>
        <div className="stats">
          <div className="stat"><div className="num"><span className="odo" data-count="3">3</span><em>+</em></div><div className="lbl">Years Experience</div></div>
          <div className="stat"><div className="num"><span className="odo" data-count="500">500</span><em>+</em></div><div className="lbl">DSA Problems</div></div>
          <div className="stat"><div className="num"><span className="odo" data-count="20">20</span><em>+</em></div><div className="lbl">Technologies</div></div>
        </div>
        <div className="edu">
          <div className="edu-item has-logo"><img className="edu-logo" src={mnitLogo} alt="Malaviya National Institute of Technology Jaipur emblem" width="48" height="48" /><div><strong>MNIT Jaipur</strong><span>B.Tech — Electronics &amp; Communication Engineering · 2019 – 2023</span></div><span className="nirf"><b>#42</b>NIRF 2025<br />Engineering</span></div>
          <div className="edu-item"><strong>S.V.P College, Mumbai</strong><span>Higher Secondary — Science · 2018</span></div>
        </div>
      </div>
      <div className="terminal" id="terminal">
        <div className="term-bar"><i></i><i></i><i></i><span>aashish@backend:~</span></div>
        <div className="term-body">{termLines.map(([tone, text]) => (
          <div key={text} className={`term-line on ${tone}`}>{text}</div>
        ))}</div>
      </div>
    </div>
  </section>
  );
}

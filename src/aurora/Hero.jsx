import { CodeDeck, TypedLine } from './Visuals';

export default function Hero({ settings }) {
  return (
  <section id="hero">
    <CodeDeck settings={settings} />
    <div className="hero-frame"></div>
    <div className="hero-inner">
      <div className="hero-tag" id="hero-tag">// Hello, World</div>
      <h1 id="hero-name">
        <span className="row">Aashish</span>
        <span className="row accent">Ravidas</span>
      </h1>
      <p className="hero-role" id="hero-role"><b>Backend</b> Software Engineer</p>
      <p className="hero-sub" id="hero-sub">Scalable Systems<i>·</i>Backend Architecture<i>·</i>Distributed Systems</p>
      <p className="hero-line" id="hero-line">Building reliable backend systems that scale.<br /><span className="hero-loc">Mumbai, India</span></p>
      <div id="typed-wrap"><span className="t-prompt">aashish@dev:~$</span><TypedLine reduced={settings.rm} /><span className="caret"></span></div>
      <div className="hero-stats" id="hero-stats">
        <div><b>3<i>+</i></b><span>Years Experience</span></div>
        <div><b>500<i>+</i></b><span>Problems Solved</span></div>
        <div><b>20<i>+</i></b><span>Technologies</span></div>
      </div>
      <div className="hero-chips" id="hero-chips">
        <span style={{'--i':0, '--chip':'186,47,255'}} data-logo="J">Java</span><span style={{'--i':1, '--chip':'69,240,160'}} data-logo="SB">Spring Boot</span><span style={{'--i':2, '--chip':'255,180,84'}} data-logo="JS">Node.js</span><span style={{'--i':3, '--chip':'255,77,225'}} data-logo="K">Kafka</span><span style={{'--i':4, '--chip':'255,74,74'}} data-logo="R">Redis</span><span style={{'--i':5, '--chip':'255,180,84'}} data-logo="AW">AWS</span><span style={{'--i':6, '--chip':'69,172,240'}} data-logo="K8">Kubernetes</span>
      </div>
      <div className="cta-row" id="hero-cta">
        <a className="btn primary magnetic" href="#projects">View My Work</a>
        <a className="btn ghost magnetic" href="#contact">Let's Connect</a>
        <button className="btn resume" onClick={() => window.print()}>Print résumé</button>
      </div>
    </div>
    <div className="scroll-hint">Scroll<i></i></div>
  </section>
  );
}

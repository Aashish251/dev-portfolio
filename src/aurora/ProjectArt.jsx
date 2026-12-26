import SceneImage from './SceneImage';

export default function ProjectArt({ system }) {
  const trading = system.icon === 'activity';
  return (
    <div className="project-art" aria-hidden="true">
      <SceneImage
        name={trading ? 'exchange' : 'health'}
        width={1536}
        height={1024}
        sizes="(max-width: 760px) min(88vw, 540px), 48vw"
      />
      <svg viewBox="0 0 1536 1024" fill="none">
        {trading ? (
          <g className="stream">
            <path d="M0 420 Q370 685 586 600 T960 600 Q1370 670 1536 410" />
            <path d="M0 519 C120 530 420 680 645 605 Q811 565 926 596 T1536 525" />
          </g>
        ) : (
          <path
            className="pulse-line"
            d="M114 394H229 q12 0 19 -9 q10 -23 21 0 q3 9 18 9 h14 l9 16 9 -101 9 126 9 -41 H452 l10 13 11 -103 10 131 10 -41 H551 M921 394H1014 l15 16 10 -102 11 128 10 -42 H1165 l12 24 12 -114 11 133 10 -43 H1400"
          />
        )}
      </svg>
      <i />
    </div>
  );
}

import type { ReactElement } from 'react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: PortfolioProject;
}

export function ProjectArtwork({ project }: ProjectArtworkProps): ReactElement {
  const titleId = `artwork-title-${project.id}`;

  return (
    <div className={`project-artwork project-artwork--${project.artwork}`}>
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-labelledby={titleId}
        className="project-artwork__svg"
      >
        <title id={titleId}>Illustrative artwork for {project.title}; not a project screenshot</title>
        <rect x="0" y="0" width="640" height="360" rx="18" className="art-ground" />

        {project.artwork === 'campus' && (
          <g>
            <path d="M56 293H584" className="art-rule" />
            <path d="M99 142 201 78l102 64v132H99z" className="campus-building" />
            <path d="M171 114V88h60v26" className="campus-roof" />
            <path d="M122 171h29v32h-29zm59 0h29v32h-29zm59 0h29v32h-29z" className="campus-window" />
            <path d="M184 227h34v47h-34z" className="campus-door" />
            <circle cx="420" cy="111" r="37" className="campus-orbit" />
            <path d="M404 111h32m-16-16v32" className="campus-cross" />
            <rect x="353" y="177" width="202" height="76" rx="14" className="art-card" />
            <circle cx="381" cy="203" r="11" className="art-dot-green" />
            <path d="M403 198h119M403 216h86" className="art-text-line" />
            <path d="M357 274c34-25 55-25 84 0s52 25 86 0" className="campus-path" />
          </g>
        )}

        {project.artwork === 'knowledge' && (
          <g>
            <circle cx="142" cy="180" r="54" className="rag-core" />
            <circle cx="142" cy="180" r="34" className="rag-core-inner" />
            <path d="M128 180h28m-14-14v28" className="rag-cross" />
            <path d="M196 180h57m0 0 40-68m-40 68 40 68m0-136h50m-50 136h50m0-136 43 68m-43 68 43-68h58" className="rag-link" />
            <circle cx="253" cy="180" r="7" className="rag-node" />
            <circle cx="293" cy="112" r="7" className="rag-node" />
            <circle cx="293" cy="248" r="7" className="rag-node" />
            <rect x="347" y="72" width="181" height="82" rx="13" className="rag-card" />
            <rect x="347" y="206" width="181" height="82" rx="13" className="rag-card rag-card--blue" />
            <path d="M369 99h113m-113 17h82m-82 17h96M369 232h113m-113 17h82m-82 17h96" className="art-text-line" />
            <circle cx="502" cy="98" r="8" className="art-dot-violet" />
            <circle cx="502" cy="232" r="8" className="art-dot-blue" />
            <text x="54" y="319" className="art-caption">RETRIEVE · CONTEXT · RESPOND</text>
          </g>
        )}

        {project.artwork === 'security' && (
          <g>
            <path d="M144 79 219 106v63c0 52-28 91-75 117-47-26-75-65-75-117v-63z" className="soc-shield" />
            <path d="m108 180 24 24 49-54" className="soc-check" />
            <path d="M236 180h57m0 0 38-59m-38 59 38 59" className="soc-link" />
            <circle cx="293" cy="180" r="7" className="art-dot-orange" />
            <rect x="337" y="86" width="223" height="66" rx="12" className="soc-node" />
            <rect x="337" y="207" width="223" height="66" rx="12" className="soc-node" />
            <circle cx="364" cy="119" r="8" className="art-dot-blue" />
            <circle cx="364" cy="240" r="8" className="art-dot-orange" />
            <path d="M386 112h143m-143 16h94m-94 105h143m-143 16h119" className="art-text-line" />
            <text x="56" y="326" className="art-caption">ILLUSTRATIVE LAB CONCEPT · NO LIVE DATA</text>
          </g>
        )}

        {project.artwork === 'recommendation' && (
          <g>
            <rect x="61" y="75" width="141" height="203" rx="15" className="movie-poster movie-poster--one" />
            <rect x="215" y="102" width="141" height="176" rx="15" className="movie-poster movie-poster--two" />
            <rect x="369" y="75" width="141" height="203" rx="15" className="movie-poster movie-poster--three" />
            <circle cx="131" cy="141" r="30" className="movie-sun" />
            <path d="M75 232c34-54 57-42 85-72s33 4 42 17v86H75z" className="movie-landscape" />
            <path d="M230 220c31-53 53-51 77-75s36 4 42 18v100H230z" className="movie-landscape movie-landscape--blue" />
            <circle cx="439" cy="136" r="31" className="movie-moon" />
            <path d="M382 231h114v47H382z" className="movie-landscape movie-landscape--violet" />
            <path d="M113 306h346" className="art-rule" />
            <path d="m496 296 12 10-12 10" className="movie-arrow" />
            <text x="80" y="328" className="art-caption">CONTENT SIGNALS + COLLABORATIVE SIGNALS</text>
          </g>
        )}

        {project.artwork === 'forecast' && (
          <g>
            <path d="M90 73v207h467" className="forecast-axis" />
            <path d="M91 125h465M91 178h465M91 231h465" className="forecast-grid" />
            <path d="m108 245 54-22 49 12 57-58 45 18 51-71 48 28" className="forecast-history" />
            <path d="m460 152 39-41 51 24" className="forecast-future" />
            <circle cx="460" cy="152" r="6" className="forecast-point" />
            <circle cx="499" cy="111" r="6" className="forecast-point forecast-point--future" />
            <circle cx="550" cy="135" r="6" className="forecast-point forecast-point--future" />
            <text x="95" y="316" className="art-caption">CONCEPTUAL FORECAST VISUAL · NOT MODEL OUTPUT</text>
            <text x="103" y="99" className="forecast-label">HISTORICAL</text>
            <text x="470" y="92" className="forecast-label forecast-label--blue">FORECAST</text>
          </g>
        )}

        {project.artwork === 'vision' && (
          <g>
            <rect x="63" y="49" width="514" height="264" rx="20" className="vision-frame" />
            <path d="M63 249c45-46 93-64 132-30 30 25 53 26 83-6 28-30 63-45 102-21 48 29 104 24 197-21v142H63z" className="vision-scene" />
            <circle cx="188" cy="133" r="34" className="vision-object vision-object--yellow" />
            <rect x="298" y="104" width="87" height="110" rx="12" className="vision-object vision-object--blue" />
            <path d="M436 170 470 110l35 60z" className="vision-object vision-object--green" />
            <rect x="147" y="92" width="83" height="83" rx="7" className="vision-box vision-box--yellow" />
            <rect x="284" y="91" width="114" height="135" rx="7" className="vision-box vision-box--blue" />
            <rect x="427" y="95" width="91" height="91" rx="7" className="vision-box vision-box--green" />
            <rect x="147" y="177" width="68" height="22" rx="5" className="vision-label vision-label--yellow" />
            <rect x="284" y="228" width="68" height="22" rx="5" className="vision-label vision-label--blue" />
            <rect x="427" y="189" width="68" height="22" rx="5" className="vision-label vision-label--green" />
            <text x="158" y="193" className="vision-label-text">OBJECT</text>
            <text x="295" y="244" className="vision-label-text">OBJECT</text>
            <text x="438" y="205" className="vision-label-text">OBJECT</text>
            <text x="82" y="337" className="art-caption">ILLUSTRATIVE DETECTION VISUAL · NOT MODEL OUTPUT</text>
          </g>
        )}
      </svg>
      <span className="project-artwork__label" aria-hidden="true">Illustrative project artwork</span>
    </div>
  );
}

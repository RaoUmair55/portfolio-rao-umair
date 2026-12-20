import { useId, type ReactElement } from 'react';

interface SchematicProps {
  projectId: string;
}

const Grid = ({ id }: { id: string }) => (
  <defs>
    <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
      <path d="M22 0H0V22" fill="none" stroke="var(--diagram-grid)" strokeWidth="0.7" />
    </pattern>
    <marker
      id={`${id}-arrow`}
      markerWidth="8"
      markerHeight="8"
      refX="6"
      refY="4"
      orient="auto"
      markerUnits="strokeWidth"
    >
      <path d="M0 0L8 4L0 8" fill="none" stroke="var(--diagram-accent)" strokeWidth="1.2" />
    </marker>
  </defs>
);

function ProctoringDiagram({ id }: { id: string }): ReactElement {
  const gridId = `${id}-proctoring-grid`;
  const titleId = `${id}-proctoring-title`;
  return (
    <svg
      className="fieldbook-diagram"
      viewBox="0 0 560 300"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Illustrative architecture of the local AI proctoring project</title>
      <Grid id={gridId} />
      <rect width="560" height="300" fill={`url(#${gridId})`} />
      <g fill="none" stroke="var(--diagram-line)" strokeWidth="1.5">
        <path d="M145 91H205" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M145 211H205" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M355 91H390V148H418" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M355 211H390V152H418" markerEnd={`url(#${gridId}-arrow)`} />
      </g>
      <g fill="var(--diagram-paper)" stroke="var(--diagram-ink)" strokeWidth="1.3">
        <rect x="22" y="58" width="123" height="66" />
        <rect x="22" y="178" width="123" height="66" />
        <rect x="205" y="48" width="150" height="86" />
        <rect x="205" y="167" width="150" height="86" />
        <rect x="418" y="111" width="122" height="76" />
      </g>
      <g fill="var(--diagram-accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.4">
        <text x="34" y="81">VIDEO</text>
        <text x="34" y="99">Candidate frame</text>
        <text x="34" y="202">AUDIO</text>
        <text x="34" y="220">Voice sample</text>
        <text x="218" y="73">VISION WORKER</text>
        <text x="218" y="94">YOLOv8 / ONNX</text>
        <text x="218" y="114">MediaPipe</text>
        <text x="218" y="192">AUDIO PIPELINE</text>
        <text x="218" y="213">WebRTC VAD</text>
        <text x="218" y="233">Speaker embeddings</text>
        <text x="430" y="139">REVIEW EVENT</text>
        <text x="430" y="159">Local inference</text>
      </g>
      <g fill="var(--diagram-mark)">
        <circle cx="185" cy="91" r="3" />
        <circle cx="185" cy="211" r="3" />
        <circle cx="389" cy="91" r="3" />
        <circle cx="389" cy="211" r="3" />
      </g>
      <text x="23" y="278" fill="var(--diagram-muted)" fontFamily="var(--font-mono)" fontSize="9">
        VISION + AUDIO / LOCAL ANALYSIS / HUMAN REVIEW
      </text>
    </svg>
  );
}

function WazuhDiagram({ id }: { id: string }): ReactElement {
  const gridId = `${id}-wazuh-grid`;
  const titleId = `${id}-wazuh-title`;
  return (
    <svg
      className="fieldbook-diagram"
      viewBox="0 0 560 300"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Endpoint telemetry and rule triage in the Wazuh SIEM lab</title>
      <Grid id={gridId} />
      <rect width="560" height="300" fill={`url(#${gridId})`} />
      <g fill="none" stroke="var(--diagram-line)" strokeWidth="1.5">
        <path d="M152 95H214" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M152 211H214" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M364 151H416" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M289 185V228" markerEnd={`url(#${gridId}-arrow)`} />
      </g>
      <g fill="var(--diagram-paper)" stroke="var(--diagram-ink)" strokeWidth="1.3">
        <rect x="23" y="63" width="129" height="64" />
        <rect x="23" y="179" width="129" height="64" />
        <rect x="214" y="113" width="150" height="72" />
        <rect x="416" y="113" width="120" height="72" />
        <rect x="214" y="228" width="150" height="43" />
      </g>
      <g fill="var(--diagram-accent)" fontFamily="var(--font-mono)" fontSize="11">
        <text x="36" y="87">WINDOWS</text>
        <text x="36" y="107">Sysmon events</text>
        <text x="36" y="203">LINUX</text>
        <text x="36" y="223">auditd / auth.log</text>
        <text x="229" y="140">WAZUH MANAGER</text>
        <text x="229" y="160">Decode + correlate</text>
        <text x="426" y="140">CUSTOM XML</text>
        <text x="426" y="160">Detection rule</text>
        <text x="228" y="254">Human review</text>
      </g>
      <g fill="var(--diagram-mark)">
        <circle cx="187" cy="95" r="3" />
        <circle cx="187" cy="211" r="3" />
        <circle cx="390" cy="151" r="3" />
      </g>
      <text x="23" y="286" fill="var(--diagram-muted)" fontFamily="var(--font-mono)" fontSize="9">
        ENDPOINT SIGNALS / CUSTOM RULES / TRIAGE
      </text>
    </svg>
  );
}

function DeepfakeDiagram({ id }: { id: string }): ReactElement {
  const gridId = `${id}-deepfake-grid`;
  const titleId = `${id}-deepfake-title`;
  return (
    <svg
      className="fieldbook-diagram"
      viewBox="0 0 560 300"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Illustrative signal-analysis research pipeline</title>
      <Grid id={gridId} />
      <rect width="560" height="300" fill={`url(#${gridId})`} />
      <g fill="var(--diagram-paper)" stroke="var(--diagram-ink)" strokeWidth="1.3">
        <rect x="22" y="92" width="105" height="84" />
        <rect x="164" y="92" width="112" height="84" />
        <rect x="313" y="92" width="101" height="84" />
        <rect x="449" y="92" width="91" height="84" />
      </g>
      <g fill="none" stroke="var(--diagram-line)" strokeWidth="1.5">
        <path d="M127 134H164" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M276 134H313" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M414 134H449" markerEnd={`url(#${gridId}-arrow)`} />
      </g>
      <g fill="var(--diagram-accent)" fontFamily="var(--font-mono)" fontSize="10">
        <text x="34" y="119">AUDIO /</text>
        <text x="34" y="139">VISUAL</text>
        <text x="34" y="159">INPUT</text>
        <text x="177" y="119">STFT +</text>
        <text x="177" y="139">LOG-MEL</text>
        <text x="177" y="159">FEATURES</text>
        <text x="326" y="129">PYTORCH</text>
        <text x="326" y="150">EVALUATION</text>
        <text x="460" y="129">ROBUSTNESS</text>
        <text x="460" y="150">CHECKS</text>
      </g>
      <path
        d="M35 221C51 221 52 201 68 201S84 241 100 241s17-20 27-20m60 0h46m54 0h46m54 0h46"
        fill="none"
        stroke="var(--diagram-mark)"
        strokeWidth="2"
      />
      <text x="23" y="278" fill="var(--diagram-muted)" fontFamily="var(--font-mono)" fontSize="9">
        ILLUSTRATIVE PIPELINE · NOT MEASURED OUTPUT
      </text>
    </svg>
  );
}

function SystemsDiagram({ id }: { id: string }): ReactElement {
  const gridId = `${id}-systems-grid`;
  const titleId = `${id}-systems-title`;
  return (
    <svg
      className="fieldbook-diagram"
      viewBox="0 0 560 300"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Coordinator, worker, scheduling, and synchronization parts in the C++ systems suite</title>
      <Grid id={gridId} />
      <rect width="560" height="300" fill={`url(#${gridId})`} />
      <g fill="none" stroke="var(--diagram-line)" strokeWidth="1.5">
        <path d="M143 147H203" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M345 112H393V79H427" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M345 182H393V215H427" markerEnd={`url(#${gridId}-arrow)`} />
        <path d="M276 186V226" markerEnd={`url(#${gridId}-arrow)`} />
      </g>
      <g fill="var(--diagram-paper)" stroke="var(--diagram-ink)" strokeWidth="1.3">
        <rect x="22" y="112" width="121" height="70" />
        <rect x="203" y="77" width="142" height="109" />
        <rect x="427" y="47" width="110" height="64" />
        <rect x="427" y="183" width="110" height="64" />
        <rect x="203" y="226" width="142" height="43" />
      </g>
      <g fill="var(--diagram-accent)" fontFamily="var(--font-mono)" fontSize="10">
        <text x="36" y="139">COORDINATOR</text>
        <text x="36" y="158">Task dispatch</text>
        <text x="218" y="101">WORKER POOL</text>
        <text x="218" y="126">Parallel inference</text>
        <text x="218" y="148">Thread synchronization</text>
        <text x="440" y="73">CPU SCHEDULER</text>
        <text x="440" y="94">FCFS · SJF · SRTF · RR</text>
        <text x="440" y="207">POSIX IPC</text>
        <text x="440" y="228">Safe sequence</text>
        <text x="217" y="252">Banker’s algorithm</text>
      </g>
      <g fill="var(--diagram-mark)">
        <circle cx="180" cy="147" r="3" />
        <circle cx="393" cy="112" r="3" />
        <circle cx="393" cy="182" r="3" />
      </g>
      <text x="23" y="287" fill="var(--diagram-muted)" fontFamily="var(--font-mono)" fontSize="9">
        COORDINATE · SCHEDULE · SYNCHRONIZE
      </text>
    </svg>
  );
}

export function ProjectSchematic({ projectId }: SchematicProps): ReactElement {
  const id = `fieldbook-${useId().replace(/:/g, '')}`;
  switch (projectId) {
    case 'proctoring-fyp':
      return <div className="schematic-stage"><ProctoringDiagram id={id} /></div>;
    case 'wazuh-siem':
      return <div className="schematic-stage"><WazuhDiagram id={id} /></div>;
    case 'deepfake-acoustic':
      return <div className="schematic-stage"><DeepfakeDiagram id={id} /></div>;
    case 'distributed-os-suite':
      return <div className="schematic-stage"><SystemsDiagram id={id} /></div>;
    default:
      return <div className="schematic-stage"><p>Architecture diagram unavailable.</p></div>;
  }
}

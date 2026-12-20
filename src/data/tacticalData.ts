export interface FlagshipProject {
  id: string;
  code: string;
  title: string;
  span: 'wide' | 'standard';
  domain: string;
  telemetryTag: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  architecture: {
    overview: string;
    pipeline: string[];
    tradeoffs: string[];
    metrics: { label: string; value: string }[];
  };
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'proctoring-fyp',
    code: 'SYS-01 // FYP',
    title: 'AI Online Exam Proctoring Desktop App (FYP)',
    span: 'wide',
    domain: 'Computer Vision & Zero-Trust Desktop',
    telemetryTag: 'ONNX / MEDIAPIPE • REAL-TIME INFERENCE',
    summary:
      'Automated desktop exam-integrity client combining multi-modal computer vision and voice verification.',
    stack: [
      'Electron.js',
      'YOLOv8 / ONNX',
      'MediaPipe',
      'WebRTC VAD',
      'Speaker Embeddings',
    ],
    githubUrl: 'https://github.com/RaoUmair55/BS_FYP-Project',
    liveUrl: 'https://fyp-details.vercel.app',
    architecture: {
      overview:
        'IntegrityFlow isolates the candidate testing session inside a hardened Electron.js desktop shell while running a local Python/ONNX Runtime inference worker. Multi-modal telemetry streams (video frames, facial landmarks, and audio buffers) are fused into deterministic violation events with dynamic risk scoring.',
      pipeline: [
        'Candidate Shell (Electron.js): Enforces window focus lock, process allowlisting, and hardware pre-flight checks before session start.',
        'Vision Worker (YOLOv8 ONNX + MediaPipe): Detects prohibited secondary devices/persons and tracks 468-point facial mesh landmarks for sustained gaze deviation.',
        'Audio Pipeline (WebRTC VAD + Speaker Embeddings): Filters background noise with Voice Activity Detection and computes cosine similarity against enrolled candidate voiceprints.',
        'Backend & Examiner Console (Node.js + MongoDB): Aggregates timestamped snapshots, severity weights, and audit logs for post-exam human review.',
      ],
      tradeoffs: [
        'Chose local ONNX Runtime quantization over cloud GPU streaming to eliminate continuous video bandwidth overhead and preserve candidate privacy.',
        'Used WebRTC VAD gating before speaker-embedding extraction so heavy neural audio inference only triggers during active speech segments.',
      ],
      metrics: [
        { label: 'Inference Mode', value: 'Local ONNX' },
        { label: 'Modalities', value: 'Vision + Audio' },
        { label: 'Verification', value: 'Cosine Sim' },
      ],
    },
  },
  {
    id: 'wazuh-siem',
    code: 'SEC-02 // TELEMETRY',
    title: 'Wazuh SIEM Enterprise Threat Detection Lab',
    span: 'standard',
    domain: 'Defensive Security & SOC',
    telemetryTag: 'RULE ID: 100201 • SEVERITY: HIGH',
    summary:
      'End-to-end SOC monitoring infrastructure with multi-endpoint telemetry and custom behavioral alerting rules.',
    stack: ['Wazuh SIEM', 'Linux / Windows Agents', 'Custom XML Rules', 'Log Triage'],
    githubUrl: 'https://github.com/RaoUmair55/SOC-Pentest-Cyber-Security-',
    liveUrl: 'https://github.com/RaoUmair55/Vulnerability_Assesment-Report',
    architecture: {
      overview:
        'Simulated enterprise SOC architecture forwarding structured endpoint telemetry from Windows (Sysmon) and Linux (auditd / auth.log) agents into a centralized Wazuh Manager & Indexer cluster for real-time correlation and incident triage.',
      pipeline: [
        'Endpoint Telemetry: Configured Wazuh agents with Windows Sysmon event channels and Linux auditd policies to capture process creation, SSH auth, and privilege escalation.',
        'Decoders & Custom XML Rules: Authored custom XML decoders and chained detection rules (e.g., Rule ID 100201 for brute-force & suspicious shell spawning) mapped to MITRE ATT&CK techniques.',
        'Vulnerability Assessment: Paired defensive monitoring with a 35-page CVSS v3.1 Metasploitable 2 vulnerability audit identifying 20 remediation targets.',
      ],
      tradeoffs: [
        'Tuned rule frequency thresholds and time windows (e.g., 60s correlation windows) to suppress false-positive noise from routine administrative scripts.',
        'Separated high-verbosity Sysmon network events from critical process-tree alerts to keep OpenSearch index storage predictable.',
      ],
      metrics: [
        { label: 'Endpoints', value: 'Win + Linux' },
        { label: 'Audit Scope', value: '20 CVSS Findings' },
        { label: 'Framework', value: 'MITRE ATT&CK' },
      ],
    },
  },
  {
    id: 'deepfake-acoustic',
    code: 'AI-03 // FORENSICS',
    title: 'Deepfake & Acoustic Sensing Detection Pipeline',
    span: 'standard',
    domain: 'Adversarial AI & Signal Forensics',
    telemetryTag: 'PYTORCH • SPECTRAL ARTIFACT ANALYSIS',
    summary:
      'Deep learning research framework detecting synthetic media manipulations and ultrasonic/acoustic signal anomalies.',
    stack: ['Python', 'PyTorch', 'Spectrogram Analysis', 'Google Colab'],
    githubUrl: 'https://github.com/RaoUmair55?tab=repositories',
    architecture: {
      overview:
        'Research framework investigating multimodal deepfake detection and acoustic anomaly sensing. Transforms raw audio-visual streams into time-frequency representations to isolate high-frequency synthesis artifacts invisible in spatial RGB or time-domain waveforms alone.',
      pipeline: [
        'Spectral Preprocessing: Extracts log-mel spectrograms and STFT phase differentials to expose vocoder and neural-codec distortion bands.',
        'PyTorch Dual-Branch Modeling: Evaluates convolutional and attention-based feature extractors across authentic and manipulated audio-visual samples.',
        'Adversarial Robustness Evaluation: Benchmarks detector stability against additive perturbation attacks and compression degradation.',
      ],
      tradeoffs: [
        'Prioritized spectrogram-domain features over raw 1D waveform convolutions to improve generalization across unseen generative vocoders.',
        'Balanced window hop length and FFT resolution to capture transient acoustic spikes without inflating GPU memory consumption on Colab.',
      ],
      metrics: [
        { label: 'Framework', value: 'PyTorch' },
        { label: 'Domain', value: 'STFT / Mel-Spec' },
        { label: 'Focus', value: 'Adversarial AI' },
      ],
    },
  },
  {
    id: 'distributed-os-suite',
    code: 'SYS-04 // KERNEL',
    title: 'Distributed ML Inference & OS Kernel Simulator Suite',
    span: 'wide',
    domain: 'Systems & Parallel Computing',
    telemetryTag: 'C++ • MULTITHREADING & SCHEDULING',
    summary:
      'Systems-level C++ suite implementing distributed ML inference and core operating system scheduling & synchronization algorithms.',
    stack: [
      'C++',
      'Distributed Inference',
      'Multithreading / Mutex',
      "Banker's Algorithm",
      'CPU Scheduling',
    ],
    githubUrl: 'https://github.com/RaoUmair55/Os_Project',
    architecture: {
      overview:
        'A low-level C++ systems engineering suite pairing a coordinator-worker distributed inference architecture with deterministic simulations of OS kernel scheduling, POSIX inter-process communication, and deadlock avoidance.',
      pipeline: [
        'Coordinator-Worker Topology: Dispatches partitioned inference workloads across concurrent worker threads with thread-safe queues and mutex synchronization.',
        'CPU Scheduling Engine: Models FCFS, Non-Preemptive SJF, Preemptive SRTF, and configurable Round-Robin time-quantum execution with Gantt telemetry.',
        "Concurrency & Deadlock Control: Implements POSIX pipe IPC pipelines, race-condition mitigation via mutex locks, and Banker's Algorithm safe-sequence verification.",
      ],
      tradeoffs: [
        'Used coarse-grained worker pool synchronization around task dispatch while keeping per-worker execution lock-free to minimize contention.',
        'Modularized scheduling, IPC, and memory allocation into isolated C++ translation units for deterministic unit benchmarking.',
      ],
      metrics: [
        { label: 'Language', value: 'Modern C++' },
        { label: 'Concurrency', value: 'POSIX + Mutex' },
        { label: 'Modules', value: 'Scheduling + IPC' },
      ],
    },
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: 'INTERNSHIP // ACTIVE PRACTICE',
    role: 'Security Operations Center (SOC) Analyst Intern',
    organization: 'Defensive Security & SIEM Operations',
    summary:
      'Deployed Wazuh SIEM lab infrastructure, configured Windows and Linux endpoint agents, monitored real-time security telemetry, and authored custom XML detection rules for behavioral log triage.',
    tags: ['Wazuh SIEM', 'Sysmon', 'Custom XML Rules', 'Incident Triage'],
  },
  {
    period: '2023 — EXPECTED 2027',
    role: 'B.S. in Computer Science (7th Semester)',
    organization: 'Air University, Islamabad',
    summary:
      'Relevant coursework and engineering focus: Deep Learning, Operating Systems, Parallel & Distributed Computing, Software Design & Architecture, and Information Security.',
    tags: ['BSCS Class of 2027', 'Deep Learning', 'Operating Systems', 'Distributed Computing'],
  },
];

export const CREDENTIALS_LIST = [
  {
    title: 'Google Cybersecurity Certificate',
    subtitle: 'Verified Credential',
    issuer: 'Google / Coursera',
    href: '/certificates/Main/Google%20Cybersecurity%20Professional%20Certificate(v.2).pdf',
  },
  {
    title: 'CompTIA PenTest+ ce Training',
    subtitle: 'Offensive Security & Pentesting',
    issuer: 'Honhaar Jawan • HONHAAR-603DCCFF57',
    href: 'https://honhaarjawan.org/verify/HONHAAR-603DCCF-57',
  },
  {
    title: 'IT Specialist – JavaScript',
    subtitle: 'Pearson VUE / Certiport',
    issuer: 'Certiport • ID wbopy-FaSd',
    href: '/certificates/Main/IT%20Specialist%20-%20JavaScript.pdf',
  },
  {
    title: 'Full-Stack Web Development',
    subtitle: 'NAVTTC Certified',
    issuer: 'PM Youth Development Program',
    href: '/certificates/Main/Full%20Stack%20Development(NAVTTC).jpeg',
  },
];

export const ARSENAL_PILLARS = [
  {
    code: '01 // CYBERSECURITY & SOC',
    title: 'Security Operations & Auditing',
    items: [
      'Wazuh SIEM',
      'Kali Linux',
      'Penetration Testing',
      'Incident Triage',
      'Network Analysis',
      'Bash',
    ],
  },
  {
    code: '02 // AI & COMPUTER VISION',
    title: 'Deep Learning & Multi-Modal Pipelines',
    items: [
      'Python',
      'PyTorch',
      'YOLOv8',
      'ONNX Runtime',
      'OpenCV',
      'MediaPipe',
      'RAG Systems',
    ],
  },
  {
    code: '03 // FULL-STACK & SYSTEMS',
    title: 'Desktop, Web & Kernel Engineering',
    items: [
      'C++',
      'JavaScript (ES6+)',
      'React',
      'Node.js',
      'Express',
      'Electron.js',
      'MongoDB',
      'Git/WSL',
    ],
  },
];

export const CONTACT_LINKS = {
  email: 'raoumair554@gmail.com',
  github: 'https://github.com/RaoUmair55',
  linkedin: 'https://www.linkedin.com/in/rao-umair-775a63257',
  domain: 'https://raoumair.me',
  resume: '/Rao-Umair-Ahmed-Resume.pdf',
};

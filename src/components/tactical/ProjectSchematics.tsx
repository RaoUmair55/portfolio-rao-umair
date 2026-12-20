import React from 'react';

interface SchematicProps {
  projectId: string;
}

export const ProjectSchematic: React.FC<SchematicProps> = ({ projectId }) => {
  switch (projectId) {
    case 'proctoring-fyp':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[var(--border-glass)] bg-[#070709] p-4 flex items-center justify-between gap-4">
          {/* Subtle grid backdrop */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Left: Vector HUD Face-Mesh Landmarks & Bounding Box */}
          <div className="relative z-10 flex items-center gap-4">
            <svg
              viewBox="0 0 180 120"
              className="w-40 sm:w-48 h-28 shrink-0"
              aria-hidden="true"
            >
              {/* YOLOv8 Bounding Box + Corner Ticks */}
              <rect
                x="34"
                y="12"
                width="112"
                height="96"
                rx="4"
                fill="rgba(16, 185, 129, 0.04)"
                stroke="rgba(16, 185, 129, 0.35)"
                strokeDasharray="4 3"
              />
              <path
                d="M34 24 V12 H46 M134 12 H146 V24 M34 96 V108 H46 M134 108 H146 V96"
                fill="none"
                stroke="#10B981"
                strokeWidth="1.6"
              />
              {/* Face Mesh Wireframe Contour */}
              <polygon
                points="90,24 114,38 118,64 106,88 90,96 74,88 62,64 66,38"
                fill="none"
                stroke="rgba(244,244,246,0.28)"
                strokeWidth="1"
              />
              {/* MediaPipe Landmark Lattice */}
              <path
                d="M66,38 L90,46 L114,38 M62,64 L90,46 L118,64 M74,88 L90,74 L106,88 M90,24 L90,96"
                fill="none"
                stroke="rgba(99,102,241,0.45)"
                strokeWidth="0.8"
              />
              {/* Eye & Gaze Landmarks */}
              <circle cx="77" cy="52" r="2.2" fill="#10B981" />
              <circle cx="103" cy="52" r="2.2" fill="#10B981" />
              <circle cx="90" cy="64" r="1.8" fill="#F4F4F6" />
              <circle cx="90" cy="78" r="1.5" fill="#8E8E98" />
              <line x1="77" y1="52" x2="84" y2="52" stroke="#10B981" strokeWidth="0.9" />
              <line x1="103" y1="52" x2="110" y2="52" stroke="#10B981" strokeWidth="0.9" />
              <text
                x="38"
                y="22"
                fill="#10B981"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                FACE_MESH // 0.98
              </text>
            </svg>

            <div className="hidden sm:flex flex-col gap-1.5 font-mono-tech text-[10px] text-[#8E8E98]">
              <div className="flex items-center gap-2 text-[#10B981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span>WEBRTC_VAD: ACTIVE</span>
              </div>
              <div>YOLOv8_ONNX: 0_VIOLATIONS</div>
              <div>COSINE_SIM: 0.942</div>
            </div>
          </div>

          {/* Right: Live Audio Waveform Bars */}
          <div className="relative z-10 flex flex-col items-end gap-2">
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#5A5A64]">
              SPEAKER_EMBEDDING // 16kHz
            </span>
            <div className="flex items-end gap-1 h-14 px-3 py-2 rounded border border-white/10 bg-white/[0.02]">
              {[28, 52, 76, 42, 88, 64, 34, 92, 58, 44, 72, 30, 50, 66, 36].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    backgroundColor: idx % 3 === 0 ? '#10B981' : 'rgba(244,244,246,0.35)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'wazuh-siem':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[var(--border-glass)] bg-[#070709] p-3.5 font-mono-tech text-[10px] flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#5A5A64] border-b border-white/[0.06] pb-2">
            <span>WAZUH-MANAGER // /var/ossec/logs/alerts.json</span>
            <span className="text-[#10B981]">AGENTS: 04 ONLINE</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="flex items-center gap-2 text-[#5A5A64] truncate">
              <span className="text-[#8E8E98]">[02:14:08]</span>
              <span>agent-win11 sysmon[14]: process_create powershell.exe</span>
            </div>
            <div className="flex items-center gap-2 text-[#8E8E98] truncate">
              <span className="text-[#8E8E98]">[02:14:11]</span>
              <span>agent-ubuntu sshd[902]: pam_unix auth failure uid=0</span>
            </div>
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-[#10B981]/35 bg-[#10B981]/10 text-[#F4F4F6]">
              <span className="truncate">
                <strong className="text-[#10B981]">ALERT</strong> Rule ID: 100201 • Severity: High •
                MITRE T1110
              </span>
              <span className="shrink-0 text-[9px] text-[#10B981] uppercase">Triaged</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] text-[#5A5A64]">
            <span>DECODER: custom-ssh-bruteforce.xml</span>
            <span>LATENCY: 12ms</span>
          </div>
        </div>
      );

    case 'deepfake-acoustic':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[var(--border-glass)] bg-[#070709] p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-wider">
            <span className="text-[#10B981]">● AUTHENTIC SPECTRUM</span>
            <span className="text-[#6366F1]">● SYNTHETIC ARTIFACT BAND</span>
          </div>

          <svg viewBox="0 0 320 90" className="w-full h-24" aria-hidden="true">
            {/* Baseline axis */}
            <line x1="0" y1="45" x2="320" y2="45" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            {/* Authentic Smooth Harmonic Wave */}
            <path
              d="M0,45 Q20,22 40,45 T80,45 T120,45 T160,45 T200,45 T240,45 T280,45 T320,45"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.6"
              opacity="0.85"
            />
            {/* Synthetic High-Frequency Jitter / Anomaly Spike */}
            <path
              d="M0,45 L18,43 L32,48 L48,40 L64,51 L80,44 L96,34 L112,56 L128,28 L144,62 L160,18 L176,72 L192,26 L208,60 L224,38 L240,52 L256,41 L280,47 L320,45"
              fill="none"
              stroke="#6366F1"
              strokeWidth="1.35"
              strokeDasharray="3 2"
            />
            {/* Highlighted Ultrasonic / Vocoder Artifact Window */}
            <rect
              x="120"
              y="10"
              width="78"
              height="70"
              rx="4"
              fill="rgba(99, 102, 241, 0.08)"
              stroke="rgba(99, 102, 241, 0.35)"
              strokeDasharray="3 3"
            />
            <text
              x="126"
              y="21"
              fill="#A5B4FC"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              Δ_ARTIFACT
            </text>
          </svg>

          <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#5A5A64]">
            <span>STFT // MEL-SPECTROGRAM</span>
            <span>PYTORCH EVAL</span>
          </div>
        </div>
      );

    case 'distributed-os-suite':
    default:
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-lg border border-[var(--border-glass)] bg-[#070709] p-4 flex items-center justify-between">
          <svg viewBox="0 0 420 110" className="w-full h-32" aria-hidden="true">
            {/* Connection Topology Lines */}
            <path
              d="M95,55 C145,55 155,22 205,22 M95,55 L205,55 M95,55 C145,55 155,88 205,88"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
            />
            <path
              d="M275,22 C310,22 315,55 345,55 M275,55 L345,55 M275,88 C310,88 315,55 345,55"
              fill="none"
              stroke="rgba(16,185,129,0.35)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Coordinator Node */}
            <rect
              x="10"
              y="33"
              width="85"
              height="44"
              rx="6"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.22)"
            />
            <text
              x="52"
              y="52"
              textAnchor="middle"
              fill="#F4F4F6"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              COORDINATOR
            </text>
            <text
              x="52"
              y="65"
              textAnchor="middle"
              fill="#10B981"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              SCHEDULER
            </text>

            {/* Worker Threads */}
            {[
              { y: 8, label: 'THREAD_01', sub: 'MUTEX_LOCK' },
              { y: 41, label: 'THREAD_02', sub: 'INFERENCE' },
              { y: 74, label: 'THREAD_03', sub: 'BANKER_SAFE' },
            ].map((w) => (
              <g key={w.label}>
                <rect
                  x="205"
                  y={w.y}
                  width="74"
                  height="28"
                  rx="5"
                  fill="rgba(16,185,129,0.06)"
                  stroke="rgba(16,185,129,0.35)"
                />
                <text
                  x="242"
                  y={w.y + 12}
                  textAnchor="middle"
                  fill="#F4F4F6"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {w.label}
                </text>
                <text
                  x="242"
                  y={w.y + 22}
                  textAnchor="middle"
                  fill="#8E8E98"
                  fontSize="6.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {w.sub}
                </text>
              </g>
            ))}

            {/* Aggregator / Output */}
            <rect
              x="345"
              y="33"
              width="66"
              height="44"
              rx="6"
              fill="rgba(99,102,241,0.08)"
              stroke="rgba(99,102,241,0.4)"
            />
            <text
              x="378"
              y="52"
              textAnchor="middle"
              fill="#F4F4F6"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              IPC_OUT
            </text>
            <text
              x="378"
              y="65"
              textAnchor="middle"
              fill="#A5B4FC"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              SYNC_OK
            </text>
          </svg>
        </div>
      );
  }
};

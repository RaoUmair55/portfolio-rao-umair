import { useEffect, useRef, useState, type KeyboardEvent, type FormEvent } from 'react';
import { Bot, LoaderCircle, Send, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PROFILE } from '../../data/portfolioData';

interface AssistantDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

function answerFromPortfolio(query: string): string {
  const normalizedQuery = query.toLowerCase();
  const project = PORTFOLIO_PROJECTS.find((item) =>
    item.title.toLowerCase().includes(normalizedQuery) ||
    normalizedQuery.includes(item.title.toLowerCase()) ||
    item.technologies.some((technology) => normalizedQuery.includes(technology.toLowerCase())),
  );

  if (project) {
    return `${project.title}: ${project.description}\n\nTechnologies: ${project.technologies.join(', ')}.\nRepository: ${project.repository}`;
  }

  if (normalizedQuery.includes('contact') || normalizedQuery.includes('hire') || normalizedQuery.includes('email')) {
    return `${PROFILE.name} is studying ${PROFILE.degree} at ${PROFILE.university}. You can reach him at ${PROFILE.email}, or connect through LinkedIn and GitHub from the contact section.`;
  }

  if (
    normalizedQuery.includes('education') ||
    normalizedQuery.includes('study') ||
    normalizedQuery.includes('cgpa') ||
    normalizedQuery.includes('university')
  ) {
    return `${PROFILE.degree} at ${PROFILE.university}, expected graduation ${PROFILE.expectedGraduation}. Current CGPA: ${PROFILE.cgpa} / ${PROFILE.cgpaScale}.`;
  }

  return `Rao's selected work covers full-stack development, AI and machine learning, computer vision, and cybersecurity. Ask about a project by name or technology, or visit the project cards for repository links.`;
}

export const AssistantDrawer = ({ open, onClose }: AssistantDrawerProps) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Hi, I’m a portfolio guide. Ask about Rao’s projects, technologies, education, or contact details.',
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = input.trim();
    if (!query || loading) return;

    const nextMessages = [...messages, { role: 'user' as const, content: query }];
    setInput('');
    setMessages(nextMessages);
    setLoading(true);
    const apiBase = import.meta.env.VITE_BACKEND_URL;

    if (!apiBase) {
      setMessages([...nextMessages, { role: 'assistant', content: answerFromPortfolio(query) }]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(`${apiBase}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ message: query, history: nextMessages.slice(1, -1) }),
      });
      if (!response.ok) throw new Error(`Assistant request failed with status ${response.status}.`);
      const data: { reply?: string } = await response.json();
      const reply = data.reply?.trim();
      if (!reply) throw new Error('The assistant returned an empty reply.');
      setMessages((current) => [...current, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error('The connected portfolio assistant could not respond.', error);
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: `The connected assistant is unavailable. Here is a local answer instead:\n\n${answerFromPortfolio(query)}`,
        },
      ]);
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return;
    const panel = event.currentTarget;
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled)'),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!open) return null;

  return (
    <div
      className="assistant-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="assistant-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="assistant-title"
        onKeyDown={handleKeyDown}
      >
        <div className="assistant-panel__header">
          <div className="assistant-panel__identity">
            <span className="assistant-panel__icon"><Bot size={19} aria-hidden="true" /></span>
            <div>
              <h2 id="assistant-title">Portfolio guide</h2>
              <p>{import.meta.env.VITE_BACKEND_URL ? 'Connected assistant' : 'Local project answers'}</p>
            </div>
          </div>
          <button
            ref={closeRef}
            className="icon-button assistant-panel__close"
            type="button"
            aria-label="Close portfolio guide"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div ref={scrollRef} className="assistant-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div
              className={`assistant-message${message.role === 'user' ? ' assistant-message--user' : ''}`}
              key={`${message.role}-${index}`}
            >
              {message.content}
            </div>
          ))}
          {loading && (
            <div className="assistant-loading" role="status">
              <LoaderCircle size={15} className="assistant-spinner" aria-hidden="true" />
              Preparing an answer…
            </div>
          )}
        </div>

        <div className="assistant-prompts" aria-label="Suggested questions">
          {['Tell me about CampusBuzz', 'What is Cyber-RAG?', 'Where did Rao study?'].map((prompt) => (
            <button type="button" key={prompt} onClick={() => setInput(prompt)}>
              {prompt}
            </button>
          ))}
        </div>

        <form className="assistant-composer" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="assistant-question">Ask about Rao’s portfolio</label>
          <input
            id="assistant-question"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about a project or technology"
            autoComplete="off"
          />
          <button type="submit" disabled={!input.trim() || loading} aria-label="Send question">
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
      </aside>
    </div>
  );
};

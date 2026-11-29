import { useState, useRef, useEffect, type FormEvent } from 'react';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { answerPortfolioQuestion, type AssistantReply } from '../utils/portfolioSearch';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  links?: AssistantReply['links'];
}

const SUGGESTED_QUESTIONS = [
  'Tell me about his AI & LLM projects',
  'What is his Cloud & DevOps experience?',
  'Which roles is Puneeth targeting?',
  'How can I contact or download his resume?',
];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hi! I'm Puneeth's workbench assistant. Ask me anything about his AI agents, Cloud & DevOps stack, production work at InfoPace, or download links.`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply = answerPortfolioQuestion(trimmed);
    const timestamp = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: trimmed },
      {
        id: `a-${timestamp + 1}`,
        sender: 'assistant',
        text: reply.text,
        links: reply.links,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <div
          role="dialog"
          aria-label="Ask my portfolio assistant"
          className="flex h-[470px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#f5ece3] text-[#171717] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#d4c4b0] bg-[#171717] px-4 py-3 text-[#f2e3cf]">
            <div className="flex items-center gap-2.5">
              <img
                src={SITE_CONFIG.portraits.circle}
                alt={SITE_CONFIG.name}
                className="h-8 w-8 rounded-full border border-[#e35342] object-cover object-top"
              />
              <div>
                <p className="font-serif-display text-sm font-bold text-[#fffbf5]">
                  Ask my portfolio
                </p>
                <p className="font-mono-tech text-[10px] text-[#e35342]">
                  Grounded in verified builds &amp; resume
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="cursor-pointer rounded-full p-1.5 text-[#f2e3cf]/75 transition hover:bg-white/10 hover:text-[#fffbf5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="paper-lined flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#e35342] font-medium text-[#fffbf5]'
                      : 'border border-[#d4c4b0] bg-[#fffbf5] text-[#171717]'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[#e8dccb] pt-2">
                      {msg.links.slice(0, 4).map((link) => (
                        <a
                          key={`${link.label}-${link.url}`}
                          href={link.url}
                          download={link.download ? true : undefined}
                          target={link.url.startsWith('http') ? '_blank' : undefined}
                          rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          onClick={() => {
                            if (link.url.startsWith('#')) setOpen(false);
                          }}
                          className="rounded-full border border-[#d4c4b0] bg-[#f2e3cf] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#171717] transition hover:border-[#e35342] hover:text-[#c24234]"
                        >
                          {link.label} {link.download ? '↓' : '↗'}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Suggested Prompts on Fresh Chat */}
            {messages.length === 1 && (
              <div className="pt-1">
                <p className="mb-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#666]">
                  Quick Prompts
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => submitQuestion(q)}
                      className="cursor-pointer rounded-full border border-[#d4c4b0] bg-[#fffbf5] px-2.5 py-1 text-left font-mono-tech text-[11px] text-[#171717] transition hover:border-[#e35342] hover:bg-[#e35342] hover:text-[#fffbf5]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#d4c4b0] bg-[#fffbf5] px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about RAG, AWS, InfoPace..."
              aria-label="Ask a question about Puneeth's portfolio"
              className="flex-1 bg-transparent font-mono-tech text-xs text-[#171717] placeholder:text-[#777] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#e35342] text-[#fffbf5] transition hover:bg-[#c24234] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#f2e3cf]/35 bg-[#171717] px-4 py-2.5 text-[#fffbf5] shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5 hover:border-[#e35342] hover:bg-[#e35342]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e35342] text-[#fffbf5] transition group-hover:bg-[#171717]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-hand text-xl leading-none tracking-wide">
            Ask my portfolio
          </span>
          <MessageSquare className="h-4 w-4 opacity-80" />
        </button>
      )}
    </div>
  );
}

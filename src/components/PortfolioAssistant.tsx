import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ExternalLink, MessageSquare, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { answerPortfolioQuestion, type AssistantReply } from '../utils/portfolioSearch';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  links?: AssistantReply['links'];
}

const SUGGESTED_QUESTIONS = [
  'What is MailOps?',
  'Tell me about iPreneur',
  'Cloud & Kubernetes experience?',
  'Education & certifications?',
  'How can I contact Puneeth?',
];

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hi! Ask me anything about Puneeth's projects (iPreneur, MailOps, Risk, GTM, LearnHub), Infopace & Rooman experience, skills, education, or contact info.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const submitQuestion = async (promptText: string) => {
    const prompt = promptText.trim();
    if (!prompt || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: prompt }]);
    setInput('');

    if (!SITE_CONFIG.chatbotApiEndpoint) {
      const reply = answerPortfolioQuestion(prompt);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: reply.text, links: reply.links },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(SITE_CONFIG.chatbotApiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt }),
      });
      const data = (await res.json()) as { answer?: string };
      if (data.answer) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.answer! }]);
      } else {
        const reply = answerPortfolioQuestion(prompt);
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: reply.text, links: reply.links },
        ]);
      }
    } catch {
      const reply = answerPortfolioQuestion(prompt);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: reply.text, links: reply.links },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Ask my portfolio assistant"
          className="mb-3 flex w-[340px] flex-col overflow-hidden rounded-[24px] border border-[#dadad3] bg-[#ffffff] shadow-[0_8px_28px_rgba(0,0,0,0.16)] sm:w-[380px] dark:border-[#2a2d35] dark:bg-[#1a1c20]"
        >
          <div className="flex items-center justify-between border-b border-[#dadad3] px-4 py-3 dark:border-[#2a2d35]">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e60023] text-[11px] font-bold text-[#ffffff]">
                AI
              </span>
              <span className="text-[14px] font-bold text-[#000000] dark:text-[#ffffff]">
                Ask my portfolio
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-1 text-[#62625b] hover:bg-[#f6f6f3] dark:text-[#9ca3af] dark:hover:bg-[#24272f]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex flex-wrap gap-1.5 border-b border-[#e5e5e0] bg-[#fbfbf9] px-3 py-2 dark:border-[#2a2d35] dark:bg-[#14161a]">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void submitQuestion(q)}
                className="rounded-full bg-[#f6f6f3] px-2.5 py-1 text-[11px] font-semibold text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#24272f] dark:text-[#e5e5e0] dark:hover:bg-[#323640]"
              >
                {q}
              </button>
            ))}
          </div>

          <div ref={scrollRef} className="max-h-72 space-y-2.5 overflow-y-auto p-4 text-[13px]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-[16px] px-3.5 py-2.5 whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'ml-8 bg-[#e60023] text-[#ffffff]'
                    : 'mr-6 bg-[#f6f6f3] text-[#33332e] dark:bg-[#24272f] dark:text-[#e5e5e0]'
                }`}
              >
                <p className="leading-[1.45]">{msg.text}</p>
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.links.map((lnk) => (
                      <a
                        key={lnk.label}
                        href={lnk.url}
                        target={lnk.download ? undefined : '_blank'}
                        rel={lnk.download ? undefined : 'noreferrer'}
                        download={lnk.download ? 'Puneeth_J_Gowda_Resume.pdf' : undefined}
                        className="inline-flex items-center gap-1 rounded-full bg-[#ffffff] px-2.5 py-1 text-[11px] font-bold text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#111214] dark:text-[#ffffff]"
                      >
                        {lnk.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-[#dadad3] p-3 dark:border-[#2a2d35]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about MailOps, iPreneur, K8s, education..."
              aria-label="Ask portfolio question"
              className="h-9 flex-1 rounded-full bg-[#f6f6f3] px-3.5 text-[13px] text-[#000000] outline-none dark:bg-[#111214] dark:text-[#ffffff]"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send question"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e60023] text-[#ffffff] hover:bg-[#cc001f]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="pin-focus inline-flex h-11 items-center gap-2 rounded-full bg-[#000000] px-4 text-[13px] font-bold text-[#ffffff] shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-transform hover:-translate-y-0.5 dark:bg-[#e60023]"
      >
        <MessageSquare className="h-4 w-4" />
        Ask my portfolio
      </button>
    </div>
  );
}

import { FormEvent, Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';

export interface ZeChatContext {
  currency: 'USD' | 'BRL';
  activePackageTitle: string;
  activeHotelName: string;
  activeMexicoTitle: string;
  selectedTourGuideLabel: string;
  partySummary: string;
  selectedRochaVazEnterprise: string;
}

interface ZeChatWidgetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
  tripContext: ZeChatContext;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'ze';
  text: string;
}

const QUICK_PROMPTS = [
  'Which Rio package fits first-timers?',
  'Tell me about Senhor Rocha Vaz’s businesses',
  'How do Nestor & Pedrao guide Vila Xurupita?',
  'How do Duckburg party discounts & tariffs work?',
];

const INITIAL_GREETING: ChatMessage = {
  id: 'ze-welcome',
  role: 'ze',
  text: '*Allo, meu amigo!* **Ze Carioca** at your Copacabana concierge desk—ask me anything about Rio flights, *Vila Xurupita* walks with **Nestor** & **Pedrao**, **Panchito’s** Mexico wing, or **Senhor Rocha Vaz’s** comic businesses!',
};

function renderInlineFormatting(text: string, isZe: boolean): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex = /(\*\*\*[^*]+?\*\*\*|\*\*[^*]+?\*\*|\*[^*\n]+?\*|_[^_\n]+?_|`[^`\n]+?`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`plain-${keyIdx++}`}>{text.slice(lastIndex, match.index)}</Fragment>
      );
    }

    const token = match[0];
    if (token.startsWith('***') && token.endsWith('***')) {
      nodes.push(
        <strong
          key={`bi-${keyIdx++}`}
          className={`font-bold italic ${isZe ? 'text-[#B84724]' : 'text-[#DDAA33]'}`}
        >
          {token.slice(3, -3)}
        </strong>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong
          key={`b-${keyIdx++}`}
          className={`font-bold ${isZe ? 'text-[#1B2B20]' : 'text-white'}`}
        >
          {renderInlineFormatting(token.slice(2, -2), isZe)}
        </strong>
      );
    } else if (
      (token.startsWith('*') && token.endsWith('*')) ||
      (token.startsWith('_') && token.endsWith('_'))
    ) {
      nodes.push(
        <em
          key={`i-${keyIdx++}`}
          className={`italic ${isZe ? 'text-[#164E36]' : 'text-[#DDAA33]'}`}
        >
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className={`font-mono text-[11px] px-1 py-0.5 border ${
            isZe
              ? 'bg-[#EFE9DB] text-[#1B2B20] border-[#1B2B20]/25'
              : 'bg-[#103A28] text-[#DDAA33] border-white/25'
          }`}
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`tail-${keyIdx++}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes;
}

function FormattedChatMessage({ text, isZe }: { text: string; isZe: boolean }) {
  const lines = text.split('\n');
  const blocks: Array<
    | { type: 'paragraph'; lines: string[] }
    | { type: 'ul'; items: string[] }
    | { type: 'ol'; items: string[] }
  > = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      continue;
    }

    const ulMatch = rawLine.match(/^\s*(?:[*-]|•)\s+(.*)$/);
    const olMatch = rawLine.match(/^\s*\d+\.\s+(.*)$/);

    if (ulMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') {
        last.items.push(ulMatch[1]);
      } else {
        blocks.push({ type: 'ul', items: [ulMatch[1]] });
      }
    } else if (olMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ol') {
        last.items.push(olMatch[1]);
      } else {
        blocks.push({ type: 'ol', items: [olMatch[1]] });
      }
    } else {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'paragraph') {
        last.lines.push(trimmed);
      } else {
        blocks.push({ type: 'paragraph', lines: [trimmed] });
      }
    }
  }

  if (blocks.length === 0) {
    return <p>{renderInlineFormatting(text, isZe)}</p>;
  }

  return (
    <div className="space-y-2">
      {blocks.map((block, blockIdx) => {
        if (block.type === 'ul') {
          return (
            <ul key={`ul-${blockIdx}`} className="list-disc pl-4 space-y-1">
              {block.items.map((item, itemIdx) => (
                <li key={`li-${itemIdx}`}>{renderInlineFormatting(item, isZe)}</li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={`ol-${blockIdx}`} className="list-decimal pl-4 space-y-1">
              {block.items.map((item, itemIdx) => (
                <li key={`oli-${itemIdx}`}>{renderInlineFormatting(item, isZe)}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={`p-${blockIdx}`}>
            {block.lines.map((line, lineIdx) => (
              <Fragment key={`l-${lineIdx}`}>
                {lineIdx > 0 && <br />}
                {renderInlineFormatting(line, isZe)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export function ZeChatWidget({
  isOpen,
  onOpenChange,
  queuedPrompt,
  onClearQueuedPrompt,
  tripContext,
}: ZeChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, messages.length]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const zeMsgId = `ze-${Date.now() + 1}`;

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, { id: zeMsgId, role: 'ze', text: '' }]);
    setInputValue('');
    setErrorText(null);
    setIsStreaming(true);

    try {
      const response = await fetch('/api/ze-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'ze-welcome')
            .map((m) => ({ role: m.role, text: m.text })),
          context: tripContext,
        }),
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream')) {
        let serverError = `Concierge desk returned HTTP ${response.status}.`;
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload?.error) serverError = payload.error;
        } catch {
          // Keep default error
        }
        throw new Error(serverError);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Streaming connection unavailable.');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine.startsWith('data:')) continue;
          const jsonStr = trimmedLine.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const event = JSON.parse(jsonStr) as {
              delta?: string;
              done?: boolean;
              error?: string;
            };
            if (event.error) {
              throw new Error(event.error);
            }
            if (event.delta) {
              accumulated += event.delta;
              setMessages((prev) =>
                prev.map((m) => (m.id === zeMsgId ? { ...m, text: accumulated } : m))
              );
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              throw parseErr;
            }
          }
        }
      }

      if (!accumulated.trim()) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === zeMsgId
              ? {
                  ...m,
                  text: 'Perdao, meu amigo—my telegraph line crackled! Please ask that one more time.',
                }
              : m
          )
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach Ze Carioca live concierge right now.';
      setErrorText(msg);
      setMessages((prev) => prev.filter((m) => m.id !== zeMsgId));
    } finally {
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    if (isOpen && queuedPrompt && !isStreaming) {
      const promptToRun = queuedPrompt;
      onClearQueuedPrompt();
      void sendQuestion(promptToRun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedPrompt]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(inputValue);
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([INITIAL_GREETING]);
    setErrorText(null);
  };

  return (
    <div className="print:hidden fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Ze Carioca Live Concierge Chat"
          className="w-[min(calc(100vw-2rem),410px)] max-h-[min(78vh,580px)] flex flex-col border-2 border-[#1B2B20] bg-[#FAF7F0] text-[#1B2B20] shadow-[6px_6px_0_#1B2B20]"
        >
          {/* Broadsheet Ink Header */}
          <div className="bg-[#164E36] text-[#F8F5EE] px-4 py-3 border-b-[1.5px] border-[#1B2B20] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/assets/aistudio/image_c42046c3.png"
                alt="Ze Carioca portrait"
                className="w-10 h-10 object-contain bg-[#FAF7F0] border border-[#DDAA33] p-0.5 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] truncate">
                  Live Agency Telegraph · Copacabana
                </p>
                <h3 className="font-display text-lg font-bold text-white leading-tight truncate">
                  Ask Ze Carioca Live
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                disabled={isStreaming}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="w-8 h-8 flex items-center justify-center border border-white/30 bg-[#103A28] hover:bg-[#1B2B20] text-[#F8F5EE] disabled:opacity-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close live chat widget"
                className="w-8 h-8 flex items-center justify-center border border-[#1B2B20] bg-[#DDAA33] hover:bg-[#E8BA4A] text-[#1B2B20] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Live Context Strip */}
          <div className="bg-[#EFE9DB] px-3.5 py-2 border-b border-[#1B2B20]/25 font-mono text-[10px] text-[#1B2B20] flex items-center justify-between gap-2">
            <span className="truncate">
              Guide: <strong className="text-[#164E36]">{tripContext.selectedTourGuideLabel}</strong>
            </span>
            <span className="shrink-0 font-bold text-[#B84724] tabular-nums">
              {tripContext.currency}
            </span>
          </div>

          {/* Messages Scroll Viewport */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAF7F0]">
            {messages.map((msg) => {
              const isZe = msg.role === 'ze';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isZe ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 border leading-relaxed ${
                      isZe
                        ? 'font-chat text-[13.5px] bg-white border-[#1B2B20] text-[#1B2B20]'
                        : 'font-sans text-[13px] bg-[#164E36] border-[#1B2B20] text-[#F8F5EE]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9px] font-bold uppercase tracking-wider mb-1 ${
                        isZe ? 'text-[#B84724]' : 'text-[#DDAA33]'
                      }`}
                    >
                      {isZe ? 'Ze Carioca' : 'Traveler'}
                    </span>
                    {msg.text ? (
                      <FormattedChatMessage text={msg.text} isZe={isZe} />
                    ) : (
                      <span className="font-mono text-[11px] italic text-[#425246]">
                        Tapping straw hat &amp; checking Rio ledger...
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 && !isStreaming && (
              <div className="pt-1 space-y-1.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#425246] inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#B84724]" aria-hidden="true" />
                  Quick Concierge Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="text-left px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#1B2B20] bg-[#EFE9DB] hover:bg-[#DDAA33] border border-[#1B2B20] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="bg-white border-[1.5px] border-[#B84724] p-3 text-xs text-[#B84724] font-medium"
              >
                {errorText}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#EFE9DB] border-t-[1.5px] border-[#1B2B20] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isStreaming}
              placeholder="Ask Ze about Rio, Mexico, Rocha Vaz..."
              aria-label="Ask Ze Carioca a travel question"
              className="flex-1 min-w-0 min-h-[40px] px-3 py-2 text-xs text-[#1B2B20] bg-white border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36]"
            />
            <button
              type="submit"
              disabled={isStreaming || !inputValue.trim()}
              aria-label="Send message to Ze Carioca"
              className="px-3.5 min-h-[40px] font-mono text-[11px] font-bold uppercase tracking-wider bg-[#B84724] hover:bg-[#99391B] disabled:opacity-50 text-white border-[1.5px] border-[#1B2B20] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isStreaming ? '...' : 'Ask'}</span>
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-3 px-4 py-2.5 min-h-[52px] bg-[#164E36] hover:bg-[#103A28] text-[#F8F5EE] border-2 border-[#1B2B20] shadow-[4px_4px_0_#1B2B20] transition-transform hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDAA33]"
      >
        <img
          src="/assets/aistudio/image_c42046c3.png"
          alt="Ze Carioca concierge icon"
          className="w-8 h-8 object-contain bg-[#FAF7F0] border border-[#DDAA33] p-0.5 shrink-0"
        />
        <span className="text-left">
          <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#DDAA33] leading-none">
            Live Chat · AI Desk
          </span>
          <span className="block font-display text-base font-bold text-white leading-tight mt-0.5">
            {isOpen ? 'Hide Ze Concierge' : 'Chat with Ze Carioca'}
          </span>
        </span>
        <MessageSquare className="w-4 h-4 text-[#DDAA33] shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  RotateCcw,
  Check,
  CheckCheck,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Trash2,
  Video,
  Phone,
  Search,
  MoreVertical,
  Smile,
  Paperclip,
  Mic,
  BadgeCheck,
  TableProperties,
} from 'lucide-react';
import { demoScenarios, workflowSteps } from '../data/demoScenarios';
import {
  createInitialConversationState,
  processUserMessage,
  formatWhatsAppTime,
  formatTodayLabel,
} from '../data/demoEngine';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { FadeIn } from './MotionPrimitives';

function renderInlineFormatting(text) {
  // Parse *bold* and _italic_ segments safely without dangerouslySetInnerHTML
  const tokens = text.split(/(\*[^*]+\*|_[^_]+_)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <strong key={idx} className="font-semibold text-[#ffffff]">
          {token.slice(1, -1)}
        </strong>
      );
    }
    if (token.startsWith('_') && token.endsWith('_') && token.length > 2) {
      return (
        <em key={idx} className="italic text-[#d1d7db]">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function WhatsAppFormattedText({ text }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1 break-words">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (trimmed === '') {
          return <div key={idx} className="h-1.5" />;
        }
        if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
          const content = trimmed.slice(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="text-[#00a884] leading-[1.35]" aria-hidden="true">
                •
              </span>
              <span className="flex-1">{renderInlineFormatting(content)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineFormatting(line)}</p>;
      })}
    </div>
  );
}

function MessageStatusTicks({ status }) {
  if (status === 'sent') {
    return (
      <Check
        className="w-3.5 h-3.5 text-[#8696a0]"
        strokeWidth={1.75}
        aria-label="Sent"
      />
    );
  }
  if (status === 'delivered') {
    return (
      <CheckCheck
        className="w-3.5 h-3.5 text-[#8696a0]"
        strokeWidth={1.75}
        aria-label="Delivered"
      />
    );
  }
  return (
    <CheckCheck
      className="w-3.5 h-3.5 text-[#53bdeb]"
      strokeWidth={1.75}
      aria-label="Read"
    />
  );
}

function buildInitialMessages(scenario) {
  return [
    {
      id: `${scenario.id}-init-1`,
      sender: 'ai',
      text: scenario.greetingBody,
      time: formatWhatsAppTime(),
      quickReplies: scenario.initialQuickReplies,
    },
  ];
}

export default function LiveDemoSection() {
  const [selectedId, setSelectedId] = useState(demoScenarios[0].id);
  const activeScenario =
    demoScenarios.find((s) => s.id === selectedId) || demoScenarios[0];

  const [messages, setMessages] = useState(() =>
    buildInitialMessages(demoScenarios[0])
  );
  const [convState, setConvState] = useState(() =>
    createInitialConversationState(demoScenarios[0])
  );
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(1);
  const [todayChip] = useState(() => formatTodayLabel());

  const timersRef = useRef([]);
  const chatContainerRef = useRef(null);
  const msgCounterRef = useRef(0);

  const clearPendingTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearPendingTimers();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const resetForScenario = (scenario) => {
    clearPendingTimers();
    setMessages(buildInitialMessages(scenario));
    setConvState(createInitialConversationState(scenario));
    setInputValue('');
    setInputError('');
    setIsTyping(false);
    setIsSending(false);
    setActiveStepIdx(1);
  };

  const handleScenarioChange = (scenario) => {
    setSelectedId(scenario.id);
    resetForScenario(scenario);
  };

  const handleResetChat = () => {
    resetForScenario(activeScenario);
  };

  const handleClearChat = () => {
    clearPendingTimers();
    setMessages([]);
    setConvState(createInitialConversationState(activeScenario));
    setInputError('');
    setIsTyping(false);
    setIsSending(false);
    setActiveStepIdx(0);
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setInputError('Please type a message or tap a quick-reply option.');
      return;
    }
    if (trimmed.length > 240) {
      setInputError('Please keep demo messages under 240 characters.');
      return;
    }
    if (isTyping || isSending) return;

    setInputError('');
    setIsSending(true);
    msgCounterRef.current += 1;
    const userMsgId = `user-${msgCounterRef.current}`;
    const userMsg = {
      id: userMsgId,
      sender: 'customer',
      text: trimmed,
      time: formatWhatsAppTime(),
      status: 'sent',
    };

    // Strip quickReplies from older messages once user replies
    setMessages((prev) => [
      ...prev.map((m) => (m.quickReplies ? { ...m, quickReplies: [] } : m)),
      userMsg,
    ]);
    setInputValue('');
    setActiveStepIdx(0);

    // Status tick progression: sent -> delivered -> read
    const tDeliver = setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsgId ? { ...m, status: 'delivered' } : m))
      );
    }, 180);

    const tRead = setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsgId ? { ...m, status: 'read' } : m))
      );
      setIsTyping(true);
      setActiveStepIdx(1);
    }, 360);

    const result = processUserMessage(activeScenario, convState, trimmed);
    const typingDelay = Math.min(
      1500,
      Math.max(700, 620 + result.replyText.length * 4)
    );

    const tLogic = setTimeout(() => {
      setActiveStepIdx(2);
    }, 360 + Math.floor(typingDelay * 0.6));

    const tReply = setTimeout(() => {
      msgCounterRef.current += 1;
      setConvState(result.nextState);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${msgCounterRef.current}`,
          sender: 'ai',
          text: result.replyText,
          time: formatWhatsAppTime(),
          quickReplies: result.quickReplies || [],
        },
      ]);
      setIsTyping(false);
      setIsSending(false);
      setActiveStepIdx(result.nextState.confirmed ? 4 : 2);
    }, 360 + typingDelay);

    timersRef.current.push(tDeliver, tRead, tLogic, tReply);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const { whatsappNumber, whatsappMessage } = siteConfig.contact;
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  const visibleFields = activeScenario.fields.filter((f) => {
    if (f.key === 'problem') {
      return (
        activeScenario.id === 'home-services' &&
        (convState.collected.service === 'AC Repair and Troubleshooting' ||
          convState.collected.service === 'AC Gas Refilling')
      );
    }
    return true;
  });

  return (
    <section
      id="live-demo"
      className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#090b10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#34b27b]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34b27b]" />
                <span>Simulated Demo</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Live AI Automation Demo
              </h2>
              <p className="mt-3 text-[#a3a9b8] text-base leading-relaxed">
                Try a simulated WhatsApp conversation. Pick an industry, tap quick
                replies or type in English or Hinglish, and watch the CRM workflow react
                live.
              </p>
            </div>

            {/* Industry Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Business demo scenarios"
            >
              {demoScenarios.map((scenario) => {
                const isSelected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleScenarioChange(scenario)}
                    className={`px-4 min-h-[44px] rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b] ${
                      isSelected
                        ? 'bg-[#191e2a] text-[#eef0f5] border border-[#eef0f5]/20'
                        : 'bg-[#11141c] text-[#a3a9b8] border border-[#eef0f5]/8 hover:text-[#eef0f5] hover:border-[#eef0f5]/16'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Main Split: WhatsApp Chat (Left) + Behind-the-Scenes Panel (Right) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* WhatsApp Web Dark Mode Frame */}
          <FadeIn className="lg:col-span-7">
            <div className="rounded-2xl lg:rounded-[26px] lg:border-[6px] lg:border-[#1f2c34] border border-[#2a3942] overflow-hidden bg-[#0b141a]">
              {/* WhatsApp Header (#202c33) */}
              <div className="px-3 sm:px-4 py-2.5 bg-[#202c33] border-b border-[#2a3942] flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#00a884]/20 border border-[#00a884]/40 flex items-center justify-center text-xs font-semibold text-[#e9edef] shrink-0">
                    {activeScenario.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-[#e9edef] truncate">
                        {activeScenario.businessName}
                      </p>
                      <BadgeCheck
                        className="w-4 h-4 text-[#00a884] shrink-0"
                        strokeWidth={2}
                        aria-label="Verified business"
                      />
                    </div>
                    <p className="text-xs text-[#8696a0] truncate">
                      {isTyping ? (
                        <span className="text-[#00a884]">typing…</span>
                      ) : (
                        'online · Simulated Demo'
                      )}
                    </p>
                  </div>
                </div>

                {/* Header Action Icons + Accessible Reset & Clear */}
                <div className="flex items-center gap-0.5 shrink-0 text-[#aebac1]">
                  <span
                    className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full opacity-60"
                    aria-hidden="true"
                  >
                    <Video className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <span
                    className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full opacity-60"
                    aria-hidden="true"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <span
                    className="hidden md:inline-flex w-9 h-9 items-center justify-center rounded-full opacity-60"
                    aria-hidden="true"
                  >
                    <Search className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Reset demo conversation"
                    aria-label="Reset demo conversation"
                    className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full hover:bg-[#2a3942] hover:text-[#e9edef] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884]"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title="Clear chat"
                    aria-label="Clear chat"
                    className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full hover:bg-[#2a3942] hover:text-[#e9edef] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884]"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <span
                    className="hidden sm:inline-flex w-8 h-9 items-center justify-center opacity-60"
                    aria-hidden="true"
                  >
                    <MoreVertical className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>

              {/* Chat Wallpaper & Messages */}
              <div
                ref={chatContainerRef}
                className="wa-chat-bg p-3 sm:p-4 h-[380px] sm:h-[420px] overflow-y-auto flex flex-col"
                aria-live="polite"
                aria-label="WhatsApp simulated conversation"
              >
                {/* Centered Date Chip */}
                <div className="flex justify-center mb-3">
                  <span className="px-3 py-1 rounded-lg bg-[#182229] text-[#8696a0] text-[11px] font-medium shadow-sm">
                    {todayChip}
                  </span>
                </div>

                {messages.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                    <div className="w-10 h-10 rounded-full bg-[#202c33] flex items-center justify-center text-[#8696a0]">
                      <MessageCircle className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#e9edef]">
                      Chat cleared
                    </p>
                    <p className="mt-1 text-xs text-[#8696a0] max-w-xs">
                      Send &quot;Hi&quot; or tap Reset to restart the{' '}
                      {activeScenario.businessName} conversation.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col">
                    {messages.map((msg, idx) => {
                      const isCustomer = msg.sender === 'customer';
                      const prevSender = idx > 0 ? messages[idx - 1].sender : null;
                      const isFirstInGroup = prevSender !== msg.sender;
                      const hasQuickReplies =
                        !isCustomer && msg.quickReplies && msg.quickReplies.length > 0;

                      return (
                        <div
                          key={msg.id}
                          className={`wa-msg-enter flex flex-col ${
                            isCustomer ? 'items-end' : 'items-start'
                          } ${isFirstInGroup && idx > 0 ? 'mt-3' : 'mt-1'}`}
                        >
                          <div className="max-w-[85%] sm:max-w-[75%]">
                            <div
                              className={`relative px-3 pt-2 pb-2 text-[13.5px] sm:text-sm leading-snug text-[#e9edef] ${
                                isCustomer
                                  ? `bg-[#005c4b] ${
                                      isFirstInGroup
                                        ? 'rounded-[8px] rounded-tr-none'
                                        : 'rounded-[8px]'
                                    }`
                                  : `bg-[#202c33] ${
                                      isFirstInGroup
                                        ? 'rounded-[8px] rounded-tl-none'
                                        : 'rounded-[8px]'
                                    }`
                              } ${hasQuickReplies ? 'rounded-b-none' : ''}`}
                            >
                              {/* WhatsApp-style corner tail on first bubble of group */}
                              {isFirstInGroup && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute top-0 w-2 h-2 ${
                                    isCustomer
                                      ? '-right-1.5 bg-[#005c4b] [clip-path:polygon(0_0,100%_0,0_100%)]'
                                      : '-left-1.5 bg-[#202c33] [clip-path:polygon(0_0,100%_0,100%_100%)]'
                                  }`}
                                />
                              )}

                              <WhatsAppFormattedText text={msg.text} />

                              <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#8696a0] tabular-nums">
                                <span>{msg.time}</span>
                                {isCustomer && (
                                  <MessageStatusTicks status={msg.status} />
                                )}
                              </div>
                            </div>

                            {/* WhatsApp Interactive Quick-Reply Buttons */}
                            {hasQuickReplies && (
                              <div className="bg-[#202c33] border-t border-[#2a3942] rounded-b-[8px] overflow-hidden divide-y divide-[#2a3942]">
                                {msg.quickReplies.map((qr) => (
                                  <button
                                    key={qr}
                                    type="button"
                                    disabled={isTyping || isSending}
                                    onClick={() => sendMessage(qr)}
                                    className="w-full min-h-[42px] px-3 py-2 text-center text-[13px] font-medium text-[#00a884] hover:bg-[#2a3942]/70 transition-colors disabled:opacity-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00a884]"
                                  >
                                    {qr}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="wa-msg-enter flex justify-start mt-3">
                    <div className="bg-[#202c33] rounded-[8px] rounded-tl-none px-4 py-3 flex items-center gap-1.5">
                      <span className="sr-only">Bot is typing</span>
                      <span className="wa-typing-dot w-1.5 h-1.5 rounded-full bg-[#8696a0]" />
                      <span className="wa-typing-dot w-1.5 h-1.5 rounded-full bg-[#8696a0] [animation-delay:150ms]" />
                      <span className="wa-typing-dot w-1.5 h-1.5 rounded-full bg-[#8696a0] [animation-delay:300ms]" />
                    </div>
                  </div>
                )}
              </div>

              {/* WhatsApp Bottom Input Bar (#202c33) */}
              <form
                onSubmit={handleFormSubmit}
                className="px-2.5 sm:px-3 py-2.5 bg-[#202c33] border-t border-[#2a3942]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="hidden sm:inline-flex w-9 h-9 items-center justify-center text-[#8696a0]"
                    aria-hidden="true"
                  >
                    <Smile className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <span
                    className="hidden sm:inline-flex w-9 h-9 items-center justify-center text-[#8696a0]"
                    aria-hidden="true"
                  >
                    <Paperclip className="w-5 h-5" strokeWidth={1.5} />
                  </span>

                  <label htmlFor="demo-chat-input" className="sr-only">
                    Type a message to test the WhatsApp AI demo
                  </label>
                  <input
                    id="demo-chat-input"
                    type="text"
                    disabled={isTyping || isSending}
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (inputError) setInputError('');
                    }}
                    placeholder={
                      isTyping ? 'Bot is typing…' : 'Type a message'
                    }
                    aria-invalid={Boolean(inputError)}
                    aria-describedby={inputError ? 'demo-input-error' : undefined}
                    className="flex-1 min-h-[42px] rounded-full bg-[#2a3942] px-4 text-sm text-[#e9edef] placeholder-[#8696a0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884] disabled:opacity-60"
                  />

                  {inputValue.trim().length > 0 ? (
                    <button
                      type="submit"
                      disabled={isTyping || isSending}
                      aria-label="Send message"
                      className="w-11 h-11 rounded-full bg-[#00a884] hover:bg-[#06cf9c] text-[#0b141a] inline-flex items-center justify-center transition-colors disabled:opacity-60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e9edef]"
                    >
                      <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setInputError('Type a message or tap a quick-reply button above.')
                      }
                      aria-label="Voice note placeholder — type a message to send"
                      className="w-11 h-11 rounded-full bg-[#2a3942] text-[#8696a0] hover:text-[#e9edef] inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a884]"
                    >
                      <Mic className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {inputError && (
                  <p
                    id="demo-input-error"
                    role="alert"
                    className="mt-2 px-2 flex items-center gap-1.5 text-xs text-[#f15c6d]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {inputError}
                  </p>
                )}
              </form>
            </div>
          </FadeIn>

          {/* Right Side: Live Behind-the-Scenes Panel */}
          <FadeIn delay={0.08} className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-medium text-[#eef0f5]">
                  How it works behind the scenes
                </h3>
                <span className="font-mono text-[11px] text-[#34b27b]">Live state</span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#a3a9b8]">
                Steps update in real time as you chat.
              </p>

              <ol className="mt-5 relative space-y-3">
                {workflowSteps.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  const isDone = idx < activeStepIdx || (convState.confirmed && idx <= 4);

                  return (
                    <li
                      key={step.id}
                      className={`rounded-xl p-3.5 border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#191e2a] border-[#34b27b]/50'
                          : isDone
                          ? 'bg-[#131722] border-[#34b27b]/25'
                          : 'bg-[#0d1017] border-[#eef0f5]/8'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                            isActive || isDone
                              ? 'bg-[#34b27b] text-[#090b10] font-medium'
                              : 'bg-[#151923] text-[#7a8296]'
                          }`}
                        >
                          {isDone && !isActive ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            idx + 1
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#eef0f5]">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#a3a9b8] leading-relaxed">
                            {step.description}
                          </p>

                          {/* Step 2: Live Intent Tag */}
                          {idx === 1 && convState.intentTag && (
                            <p className="mt-2 inline-block font-mono text-[11px] text-[#34b27b] bg-[#090b10] border border-[#34b27b]/25 px-2 py-1 rounded">
                              Understood: {convState.intentTag}
                            </p>
                          )}

                          {/* Step 3: Live Field Checklist */}
                          {idx === 2 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {visibleFields.map((f) => {
                                const filled = Boolean(convState.collected[f.key]);
                                return (
                                  <span
                                    key={f.key}
                                    className={`inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded border ${
                                      filled
                                        ? 'bg-[#34b27b]/15 text-[#34b27b] border-[#34b27b]/35'
                                        : 'bg-[#090b10] text-[#7a8296] border-[#eef0f5]/8'
                                    }`}
                                  >
                                    {filled && (
                                      <Check className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                                    )}
                                    {f.label}
                                  </span>
                                );
                              })}
                            </div>
                          )}

                          {/* Step 4: Mini Google Sheets Row Preview on Confirmation */}
                          {idx === 3 && convState.confirmed && (
                            <div className="mt-2.5 rounded-lg bg-[#090b10] border border-[#34b27b]/30 p-2.5 overflow-x-auto">
                              <div className="flex items-center gap-1.5 text-[11px] text-[#34b27b] font-mono mb-1.5">
                                <TableProperties className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                                <span>Sheet row appended (demo)</span>
                              </div>
                              <table className="w-full text-left font-mono text-[11px] text-[#eef0f5] border-collapse">
                                <thead>
                                  <tr className="text-[#7a8296] border-b border-[#eef0f5]/10">
                                    <th className="pr-2 pb-1 font-normal">ID</th>
                                    <th className="pr-2 pb-1 font-normal">Name</th>
                                    <th className="pr-2 pb-1 font-normal">Service</th>
                                    <th className="pr-2 pb-1 font-normal">Date</th>
                                    <th className="pb-1 font-normal">Status</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="pr-2 pt-1 tabular-nums">{convState.bookingId}</td>
                                    <td className="pr-2 pt-1 truncate max-w-[70px]">
                                      {convState.collected.name || 'Guest'}
                                    </td>
                                    <td className="pr-2 pt-1 truncate max-w-[90px]">
                                      {convState.collected.service}
                                    </td>
                                    <td className="pr-2 pt-1 tabular-nums">
                                      {convState.collected.date}
                                    </td>
                                    <td className="pt-1 text-[#34b27b]">Confirmed</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          )}

                          {/* Step 5: Reminder Scheduled */}
                          {idx === 4 && convState.confirmed && (
                            <p className="mt-2 font-mono text-[11px] text-[#34b27b]">
                              Confirmation sent · Reminder scheduled
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Demo Conversion CTA */}
            <div className="surface-card rounded-2xl p-6">
              <h3 className="text-lg font-medium text-[#eef0f5]">
                Want this for your business?
              </h3>
              <p className="mt-1.5 text-sm text-[#a3a9b8]">
                We customize the responses, booking rules, and Google Sheets CRM around
                your real services.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact?intent=demo"
                  onClick={() => trackCtaClick('demo_cta_click', 'Live Demo Section')}
                  className="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCtaClick('whatsapp_cta_click', 'Live Demo Section')
                    }
                    className="btn-secondary inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                  >
                    <MessageCircle className="w-4 h-4 text-[#34b27b]" strokeWidth={1.5} aria-hidden="true" />
                    WhatsApp Us
                  </a>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

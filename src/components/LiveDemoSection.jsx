import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  RotateCcw,
  CheckCheck,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import { demoScenarios, workflowSteps } from '../data/demoScenarios';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { FadeIn } from './MotionPrimitives';

const quickReplies = [
  { label: 'Book Appointment', key: 'appointment' },
  { label: 'Check Pricing', key: 'pricing' },
  { label: 'Talk to Support', key: 'support' },
];

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function classifyIntent(text) {
  const lower = text.toLowerCase();
  if (
    lower.includes('book') ||
    lower.includes('appointment') ||
    lower.includes('slot') ||
    lower.includes('schedule') ||
    lower.includes('table') ||
    lower.includes('visit')
  ) {
    return 'appointment';
  }
  if (
    lower.includes('price') ||
    lower.includes('pricing') ||
    lower.includes('cost') ||
    lower.includes('fee') ||
    lower.includes('menu') ||
    lower.includes('charge')
  ) {
    return 'pricing';
  }
  if (
    lower.includes('support') ||
    lower.includes('help') ||
    lower.includes('talk') ||
    lower.includes('human') ||
    lower.includes('issue')
  ) {
    return 'support';
  }
  return 'fallback';
}

export default function LiveDemoSection() {
  const [selectedId, setSelectedId] = useState(demoScenarios[0].id);
  const activeScenario =
    demoScenarios.find((s) => s.id === selectedId) || demoScenarios[0];

  const [messages, setMessages] = useState(activeScenario.initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(4);

  const timersRef = useRef([]);
  const chatContainerRef = useRef(null);

  const clearPendingTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearPendingTimers();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleScenarioChange = (scenario) => {
    clearPendingTimers();
    setSelectedId(scenario.id);
    setMessages(scenario.initialMessages);
    setInputValue('');
    setInputError('');
    setIsTyping(false);
    setActiveStepIdx(4);
  };

  const handleResetChat = () => {
    clearPendingTimers();
    setMessages(activeScenario.initialMessages);
    setInputError('');
    setIsTyping(false);
    setActiveStepIdx(4);
  };

  const handleClearChat = () => {
    clearPendingTimers();
    setMessages([]);
    setInputError('');
    setIsTyping(false);
    setActiveStepIdx(0);
  };

  const sendMessage = (text, forcedIntent = null) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setInputError('Please enter a message or tap a quick-reply button.');
      return;
    }
    if (trimmed.length > 240) {
      setInputError('Please keep demo messages under 240 characters.');
      return;
    }
    if (isTyping) return;

    setInputError('');
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'customer',
      text: trimmed,
      time: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);
    setActiveStepIdx(0);

    const intentKey = forcedIntent || classifyIntent(trimmed);
    const replyText =
      activeScenario.responses[intentKey] || activeScenario.responses.fallback;

    const t1 = setTimeout(() => setActiveStepIdx(1), 160);
    const t2 = setTimeout(() => setActiveStepIdx(2), 340);
    const t3 = setTimeout(() => setActiveStepIdx(3), 520);
    const t4 = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: replyText,
          time: getCurrentTimeLabel(),
        },
      ]);
      setIsTyping(false);
      setActiveStepIdx(4);
    }, 700);

    timersRef.current.push(t1, t2, t3, t4);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const { whatsappNumber, whatsappMessage } = siteConfig.contact;
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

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
                <span>Simulated Interactive Demo</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Live AI Automation Demo
              </h2>
              <p className="mt-3 text-[#a3a9b8] text-base leading-relaxed">
                Test how a WhatsApp assistant handles real local-business enquiries.
                Pick a business type below and send a message.
              </p>
            </div>

            {/* Business Scenario Switcher */}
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

        {/* Main Split: WhatsApp Chat Demo + Workflow Showcase */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive WhatsApp Chat Interface */}
          <FadeIn className="lg:col-span-7">
            <div className="surface-card rounded-2xl overflow-hidden">
              {/* WhatsApp-style Header */}
              <div className="px-4 sm:px-5 py-3.5 bg-[#151923] border-b border-[#eef0f5]/8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-xs font-mono font-medium text-[#eef0f5] shrink-0">
                    {activeScenario.businessName
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#eef0f5] truncate">
                      {activeScenario.businessName}
                    </p>
                    <p className="text-xs text-[#34b27b] truncate">
                      {activeScenario.assistantRole} · Simulated Demo
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Reset sample conversation"
                    aria-label="Reset sample conversation"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#191e2a] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title="Clear chat"
                    aria-label="Clear chat"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#191e2a] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div
                ref={chatContainerRef}
                className="p-4 sm:p-5 h-[340px] sm:h-[372px] overflow-y-auto space-y-3 bg-[#0d1017]"
                aria-live="polite"
              >
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4">
                    <div className="w-10 h-10 rounded-full bg-[#151923] border border-[#eef0f5]/8 flex items-center justify-center text-[#7a8296]">
                      <MessageCircle className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#eef0f5]">
                      Conversation cleared
                    </p>
                    <p className="mt-1 text-xs text-[#a3a9b8] max-w-xs">
                      Type a message below or tap a quick-reply button to test the{' '}
                      {activeScenario.label.toLowerCase()} assistant.
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isCustomer = msg.sender === 'customer';
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isCustomer ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] sm:max-w-[78%] rounded-xl px-4 py-2.5 text-sm leading-relaxed border border-[#eef0f5]/8 ${
                            isCustomer
                              ? 'bg-[#192334] text-[#eef0f5] rounded-br-sm'
                              : 'bg-[#151923] text-[#eef0f5] rounded-bl-sm'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[11px] text-[#7a8296] tabular-nums">
                            <span>{msg.time}</span>
                            {isCustomer && (
                              <CheckCheck
                                className="w-3.5 h-3.5 text-[#34b27b]"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-[#151923] border border-[#eef0f5]/8 rounded-xl rounded-bl-sm px-4 py-2.5 text-xs text-[#a3a9b8]">
                      <span>Typing response...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Reply Buttons (44px tap targets on mobile) */}
              <div className="px-4 sm:px-5 py-3 bg-[#11141c] border-t border-[#eef0f5]/8 flex flex-wrap gap-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.key}
                    type="button"
                    disabled={isTyping}
                    onClick={() => sendMessage(qr.label, qr.key)}
                    className="px-3.5 min-h-[44px] sm:min-h-[36px] rounded-lg text-xs sm:text-sm font-medium bg-[#191e2a] text-[#eef0f5] border border-[#eef0f5]/10 hover:border-[#eef0f5]/22 hover:bg-[#202636] transition-colors duration-150 disabled:opacity-50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={handleFormSubmit}
                className="p-3 sm:p-4 bg-[#151923] border-t border-[#eef0f5]/8"
              >
                <div className="flex items-center gap-2">
                  <label htmlFor="demo-chat-input" className="sr-only">
                    Type a message to test the AI chatbot demo
                  </label>
                  <input
                    id="demo-chat-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (inputError) setInputError('');
                    }}
                    placeholder={`Message ${activeScenario.businessName}`}
                    aria-invalid={Boolean(inputError)}
                    aria-describedby={inputError ? 'demo-input-error' : undefined}
                    className="flex-1 min-h-[44px] rounded-lg bg-[#090b10] border border-[#eef0f5]/12 px-3.5 text-sm text-[#eef0f5] placeholder-[#7a8296] focus:outline-none focus:border-[#34b27b]"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    aria-label="Send demo message"
                    className="btn-primary w-11 h-11 rounded-lg inline-flex items-center justify-center disabled:opacity-60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
                  >
                    <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                {inputError && (
                  <p
                    id="demo-input-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-[#e5484d]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {inputError}
                  </p>
                )}
              </form>
            </div>
          </FadeIn>

          {/* Automation Workflow Showcase */}
          <FadeIn delay={0.08} className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-6">
              <h3 className="text-lg font-medium text-[#eef0f5]">
                How it works behind the scenes
              </h3>
              <p className="mt-1.5 text-sm text-[#a3a9b8]">
                Each step activates as a message moves from WhatsApp to your CRM.
              </p>

              <ol className="mt-5 space-y-2.5">
                {workflowSteps.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  return (
                    <li
                      key={step.id}
                      className={`rounded-xl p-3.5 border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#191e2a] border-[#34b27b]/45'
                          : 'bg-[#0d1017] border-[#eef0f5]/8'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                            isActive
                              ? 'bg-[#34b27b] text-[#090b10] font-medium'
                              : 'bg-[#151923] text-[#7a8296]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#eef0f5]">
                            {step.title}
                          </p>
                          <p className="mt-1 text-xs text-[#a3a9b8] leading-relaxed">
                            {step.description}
                          </p>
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

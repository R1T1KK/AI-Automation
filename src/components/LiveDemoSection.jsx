import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Send,
  RotateCcw,
  CheckCheck,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Sparkles,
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
  const shouldReduceMotion = useReducedMotion();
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
      className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#050814]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Simulated Interactive Demo
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
                Live AI Automation Demo
              </h2>
              <p className="mt-3 text-slate-400 text-base">
                Test how a WhatsApp AI assistant handles real local-business enquiries.
                Choose a business type below and try sending a message.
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
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'btn-primary-gradient text-white shadow-sm'
                        : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-violet-500/40 hover:text-white'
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
            <div className="rounded-3xl overflow-hidden border border-slate-700/70 bg-[#0b1322] shadow-2xl shadow-black/40">
              {/* WhatsApp-style Header */}
              <div className="px-4 sm:px-5 py-3.5 bg-[#101c2e] border-b border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {activeScenario.businessName}
                    </p>
                    <p className="text-[11px] text-emerald-400 truncate">
                      {activeScenario.assistantRole} • Simulated Demo
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Reset sample conversation"
                    aria-label="Reset sample conversation"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title="Clear chat"
                    aria-label="Clear chat"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div
                ref={chatContainerRef}
                className="p-4 sm:p-5 h-[340px] sm:h-[370px] overflow-y-auto space-y-3.5 bg-[#080e1a]"
                aria-live="polite"
              >
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4">
                    <div className="w-11 h-11 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-200">
                      Conversation cleared
                    </p>
                    <p className="mt-1 text-xs text-slate-400 max-w-xs">
                      Type a message below or tap a quick-reply button to test the{' '}
                      {activeScenario.label.toLowerCase()} AI assistant.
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
                          className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                            isCustomer
                              ? 'bg-[#1c3554] text-slate-100 rounded-br-sm border border-blue-500/20'
                              : 'bg-[#131d31] text-slate-200 rounded-bl-sm border border-slate-700/60'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                            <span>{msg.time}</span>
                            {isCustomer && (
                              <CheckCheck
                                className="w-3.5 h-3.5 text-blue-400"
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
                    <div className="bg-[#131d31] border border-slate-700/60 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                      <span className="sr-only">AI is typing</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:120ms]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:240ms]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Reply Buttons */}
              <div className="px-4 sm:px-5 py-2.5 bg-[#0c1526] border-t border-slate-800/80 flex flex-wrap gap-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.key}
                    type="button"
                    disabled={isTyping}
                    onClick={() => sendMessage(qr.label, qr.key)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-800/80 text-violet-300 border border-violet-500/25 hover:bg-violet-500/15 hover:border-violet-400/50 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={handleFormSubmit}
                className="p-3 sm:p-4 bg-[#101c2e] border-t border-slate-800"
              >
                <div className="flex items-center gap-2.5">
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
                    placeholder={`Message ${activeScenario.businessName}...`}
                    aria-invalid={Boolean(inputError)}
                    aria-describedby={inputError ? 'demo-input-error' : undefined}
                    className="flex-1 rounded-xl bg-[#080e1a] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    aria-label="Send demo message"
                    className="btn-primary-gradient px-4 py-2.5 rounded-xl text-white inline-flex items-center justify-center disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {inputError && (
                  <p
                    id="demo-input-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {inputError}
                  </p>
                )}
              </form>
            </div>
          </FadeIn>

          {/* Automation Workflow Showcase */}
          <FadeIn delay={0.1} className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">
                How It Works Behind the Scenes
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                Watch each step activate as a message moves from WhatsApp to your CRM.
              </p>

              <ol className="mt-6 space-y-3">
                {workflowSteps.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  return (
                    <motion.li
                      key={step.id}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { scale: isActive ? 1.01 : 1 }
                      }
                      transition={{ duration: 0.2 }}
                      className={`rounded-2xl p-4 border transition-colors ${
                        isActive
                          ? 'bg-violet-500/12 border-violet-500/50'
                          : 'bg-slate-900/60 border-slate-800/80'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            isActive
                              ? 'btn-primary-gradient text-white'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {step.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            {/* Demo Conversion CTA */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-violet-500/30">
              <h3 className="text-lg font-bold text-white">
                Want this for your business?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                We customize the AI responses, booking rules, and Google Sheets CRM around
                your real services.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact?intent=demo"
                  onClick={() => trackCtaClick('demo_cta_click', 'Live Demo Section')}
                  className="btn-primary-gradient flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCtaClick('whatsapp_cta_click', 'Live Demo Section')
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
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


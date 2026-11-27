import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, RefreshCw, Mic, MicOff, ExternalLink, ArrowRight, BookOpen } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { askTalaAI } from '../../services/aiService';

const STORAGE_KEY = 'tala_portfolio_ai_chat_v3';

const INITIAL_WELCOME = {
  id: 'welcome',
  sender: 'ai',
  text: 'يا أهلاً وسهلاً بك! 👋 أنا المساعد الذكي الخاص بالمطورة **تالة ابوشيحة**.\nيسعدني جداً الإجابة على أي استفسار بخصوص مهارات تالة، مشاريعها الحية، خبراتها في TAQAT و Kafeeli، أو كيفية التواصل معها لبدء مشروع جديد. تفضل بسؤالي أو اختر من الأسئلة السريعة بالأعلى! ✨',
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  actions: [
    { type: 'scroll', target: '#projects', label: 'استعراض المشاريع المميزة 🚀' },
    { type: 'scroll', target: '#skills', label: 'الترسانة التقنية ⚡' },
    { type: 'link', target: 'https://wa.me/970594828270', label: 'محادثة واتساب مباشرة 💬' },
  ],
};

const DEFAULT_QUICK_QUESTIONS = [
  { label: 'من هي تالة؟ 🌸', query: 'مين هي تالة ابوشيحة وما هو مجالها؟' },
  { label: 'أبرز المشاريع 🌟', query: 'ما هي أبرز المشاريع التي طورتها تالة؟' },
  { label: 'الترسانة التقنية ⚡', query: 'ما هي التقنيات والمهارات التي تتقنها تالة؟' },
  { label: 'التواصل والتوظيف 📬', query: 'كيف يمكنني التواصل مع تالة أو توظيفها؟' },
  { label: 'تدريب طاقات 💼', query: 'أخبرني عن خبرة تالة في التدريب وبرنامج TAQAT' },
  { label: 'السيرة الذاتية (CV) 📄', query: 'كيف يمكنني استعراض وتحميل الـ CV الخاص بتالة؟' },
  { label: 'Who is Tala? 🚀', query: 'Who is Tala Abusheha and what does she do?' },
];

export default function PortfolioAIAssistant() {
  const { isDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return [INITIAL_WELCOME];
  });

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [followUpChips, setFollowUpChips] = useState(DEFAULT_QUICK_QUESTIONS);

  const chatBottomRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Save conversation to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  // Speech Recognition (Microphone) Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'ar-SA';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputMessage((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('المتصفح الحالي لا يدعم التعرف على الصوت المباشر.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
      }
    }
  };

  // Stream Typewriter Effect for newly generated message
  const streamMessage = (fullText, actions, sources, msgId) => {
    let currentIdx = 0;
    const step = fullText.length > 200 ? 3 : fullText.length > 80 ? 2 : 1;

    const interval = setInterval(() => {
      currentIdx += step;
      if (currentIdx >= fullText.length) {
        clearInterval(interval);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msgId ? { ...m, text: fullText, isStreaming: false, actions, sources } : m
          )
        );
      } else {
        const partial = fullText.slice(0, currentIdx);
        setMessages((prev) =>
          prev.map((m) => (m.id === msgId ? { ...m, text: partial, isStreaming: true } : m))
        );
      }
    }, 15);
  };

  const handleSendMessage = async (textToSend) => {
    const text = typeof textToSend === 'string' ? textToSend : inputMessage;
    if (!text.trim() || isLoading) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const { text: aiReply, actions, followUps, sources } = await askTalaAI(text.trim(), messages);
      const aiMsgId = (Date.now() + 1).toString();

      const placeholderMsg = {
        id: aiMsgId,
        sender: 'ai',
        text: '',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, placeholderMsg]);
      setIsLoading(false);

      // Start streaming characters with RAG sources
      streamMessage(aiReply, actions, sources, aiMsgId);

      // Update follow-up chips if available
      if (followUps && followUps.length > 0) {
        setFollowUpChips(
          followUps.map((item) => ({
            label: item,
            query: item,
          }))
        );
      }
    } catch {
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: 'عذراً، حدث خطأ بسيط. يمكنك التواصل مع تالة مباشرة عبر البريد talaabusheha@gmail.com أو الواتساب +970594828270.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([INITIAL_WELCOME]);
    setFollowUpChips(DEFAULT_QUICK_QUESTIONS);
  };

  const handleActionClick = (action) => {
    if (action.type === 'scroll') {
      const targetElement = document.querySelector(action.target);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'link') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    }
  };

  // Helper to format basic markdown like **bold**, newlines and links
  const formatText = (content) => {
    if (!content) return null;
    const lines = content.split('\n');
    return lines.map((line, i) => {
      const formattedLine = line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g).map((chunk, j) => {
        if (chunk.startsWith('**') && chunk.endsWith('**')) {
          return <strong key={j} className="font-bold text-inherit">{chunk.slice(2, -2)}</strong>;
        }
        if (chunk.startsWith('[') && chunk.includes('](') && chunk.endsWith(')')) {
          const title = chunk.substring(1, chunk.indexOf(']('));
          const url = chunk.substring(chunk.indexOf('](') + 2, chunk.length - 1);
          return (
            <a
              key={j}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange underline hover:opacity-80 font-semibold"
            >
              {title}
            </a>
          );
        }
        return chunk;
      });

      return (
        <React.Fragment key={i}>
          {formattedLine}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <>
      {/* Floating Action Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Ask Tala's AI Assistant"
            className="group relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-orange text-graphite font-bold shadow-lg hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-300 border border-graphite/10"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-graphite opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-graphite"></span>
            </span>
            <Sparkles className="w-5 h-5 text-graphite" />
            <span className="text-sm tracking-wide hidden sm:inline font-bold">Ask about Tala</span>
          </button>
        )}
      </div>

      {/* Chat Window Modal */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[600px] max-h-[85vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-6 ${
            isDarkMode
              ? 'bg-graphite/95 border-cloud/15 text-cloud shadow-black/80'
              : 'bg-cloud/95 border-graphite/15 text-graphite shadow-graphite/10'
          }`}
        >
          {/* Header */}
          <div
            className={`px-5 py-4 border-b flex items-center justify-between ${
              isDarkMode ? 'bg-graphite border-cloud/10' : 'bg-cloud border-graphite/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange flex items-center justify-center text-graphite shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm">Ask about Tala</h3>
                  <span className="w-2 h-2 rounded-full bg-orange animate-pulse"></span>
                </div>
                <p className={`text-[11px] flex items-center gap-1 ${isDarkMode ? 'text-cloud/70' : 'text-graphite/70'} font-medium`}>
                  <span>AI Portfolio Assistant</span>
                  <span>•</span>
                  <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                    isDarkMode ? 'bg-cloud/[0.08] text-cloud border-cloud/10' : 'bg-graphite/[0.07] text-graphite border-graphite/10'
                  }`}>
                    RAG Powered ⚡
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title="Reset conversation"
                className={`p-2 rounded-xl transition-colors ${
                  isDarkMode
                    ? 'text-cloud/60 hover:text-cloud hover:bg-cloud/10'
                    : 'text-graphite/60 hover:text-graphite hover:bg-graphite/10'
                }`}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className={`p-2 rounded-xl transition-colors ${
                  isDarkMode
                    ? 'text-cloud/60 hover:text-cloud hover:bg-cloud/10'
                    : 'text-graphite/60 hover:text-graphite hover:bg-graphite/10'
                }`}
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompts Carousel */}
          <div
            className={`px-4 py-2.5 border-b overflow-x-auto no-scrollbar flex gap-2 ${
              isDarkMode ? 'bg-graphite/40 border-cloud/10' : 'bg-cloud/40 border-graphite/10'
            }`}
          >
            {followUpChips.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q.query)}
                disabled={isLoading}
                className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap font-medium transition-all duration-200 active:scale-95 flex-shrink-0 ${
                  isDarkMode
                    ? 'bg-cloud/[0.08] hover:bg-orange hover:text-graphite border-cloud/10 text-cloud'
                    : 'bg-graphite/[0.07] hover:bg-orange hover:text-graphite border-graphite/10 text-graphite'
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-lg bg-orange/15 border border-orange/30 text-orange flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs flex flex-col gap-2 ${
                    msg.sender === 'user'
                      ? 'bg-graphite text-cloud dark:bg-cloud dark:text-graphite rounded-br-none font-medium'
                      : isDarkMode
                      ? 'bg-graphite border border-cloud/10 text-cloud rounded-bl-none'
                      : 'bg-cloud border border-graphite/10 text-graphite rounded-bl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{formatText(msg.text)}</div>

                  {/* RAG Knowledge Citations / Sources */}
                  {msg.sources && msg.sources.length > 0 && !msg.isStreaming && (
                    <div className="pt-2 border-t border-orange/20 flex flex-col gap-1.5 mt-1">
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-orange">
                        <BookOpen className="w-3 h-3 text-orange" />
                        <span>المصادر المسترجعة (RAG Knowledge):</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((src, sIdx) => (
                          <a
                            key={sIdx}
                            href={src.url}
                            target={src.url.startsWith('http') ? '_blank' : '_self'}
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              if (src.url.startsWith('#')) {
                                e.preventDefault();
                                const el = document.querySelector(src.url);
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                              isDarkMode
                                ? 'bg-cloud/[0.08] hover:bg-orange hover:text-graphite text-cloud border border-cloud/10'
                                : 'bg-graphite/[0.07] hover:bg-orange hover:text-graphite text-graphite border border-graphite/10'
                            }`}
                          >
                            <span>{src.label}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Interactive Action Triggers (Smooth Scroll / Links) */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-orange/20 mt-1">
                      {msg.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleActionClick(act)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all duration-200 hover:scale-105 active:scale-95 shadow-xs ${
                            isDarkMode
                              ? 'bg-cloud/[0.08] hover:bg-orange hover:text-graphite border border-cloud/10 text-cloud'
                              : 'bg-graphite/[0.07] hover:bg-orange hover:text-graphite border border-graphite/10 text-graphite'
                          }`}
                        >
                          {act.label}
                          {act.type === 'link' ? (
                            <ExternalLink className="w-3 h-3" />
                          ) : (
                            <ArrowRight className="w-3 h-3" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    className={`text-[9px] mt-0.5 text-right ${
                      msg.sender === 'user' ? (isDarkMode ? 'text-graphite/60' : 'text-cloud/60') : (isDarkMode ? 'text-cloud/50' : 'text-graphite/50')
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-lg bg-orange/15 border border-orange/30 text-orange flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div
                  className={`rounded-2xl rounded-bl-none px-4 py-3 text-xs border ${
                    isDarkMode ? 'bg-graphite border-cloud/10 text-cloud' : 'bg-cloud border-graphite/10 text-graphite'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Input Footer */}
          <div
            className={`p-3 border-t ${
              isDarkMode ? 'bg-graphite border-cloud/10' : 'bg-cloud border-graphite/10'
            }`}
          >
            <div className="relative flex items-center gap-1.5">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? 'جارٍ الاستماع لصوتك...' : 'Ask about Tala or speak...'}
                className={`w-full py-2.5 pl-4 pr-20 rounded-xl text-xs border transition-all focus:outline-none ${
                  isListening
                    ? 'border-orange ring-2 ring-orange/30'
                    : isDarkMode
                    ? 'bg-graphite border-cloud/15 text-cloud placeholder:text-cloud/40 focus:border-orange'
                    : 'bg-cloud border-graphite/15 text-graphite placeholder:text-graphite/40 focus:border-orange shadow-xs'
                }`}
              />

              {/* Microphone Speech Button */}
              <button
                type="button"
                onClick={toggleListening}
                className={`absolute right-10 p-2 rounded-lg transition-all duration-200 ${
                  isListening
                    ? 'bg-orange text-graphite animate-pulse shadow-md'
                    : isDarkMode
                    ? 'text-cloud/60 hover:text-orange hover:bg-cloud/10'
                    : 'text-graphite/60 hover:text-orange hover:bg-graphite/10'
                }`}
                title={isListening ? 'إيقاف التسجيل الصوتي' : 'تحدث بالصوت'}
                aria-label="Voice input"
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              </button>

              {/* Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="absolute right-1.5 p-2 rounded-lg bg-orange hover:opacity-90 disabled:opacity-40 text-graphite font-bold transition-all duration-200 shadow-xs"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

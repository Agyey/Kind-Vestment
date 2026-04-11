'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { findBestMatch, getContextTopic } from '@/lib/chat-responses';

interface ChatMessage {
  id: string;
  role: 'user' | 'vestor';
  text: string;
  timestamp: number;
}

interface AIChatTutorProps {
  className?: string;
  contextPath?: string; // current page path for context-aware responses
}

export function AIChatTutor({ className, contextPath }: AIChatTutorProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'vestor',
      text: "Hoot hoot! I'm Vestor, your investment owl tutor. Ask me anything about stocks, trading, indicators, or investing strategies. I'm here to help!",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const topic = contextPath ? getContextTopic(contextPath) : undefined;
      const response = findBestMatch(trimmed, topic);

      const vestorMessage: ChatMessage = {
        id: `vestor-${Date.now()}`,
        role: 'vestor',
        text: response,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, vestorMessage]);
      setIsTyping(false);
    }, 500 + Math.random() * 500);
  }, [input, contextPath]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <Card variant="default" className={cn('flex flex-col h-[500px]', className)}>
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#1a1a2e]">
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-xl">
          🦉
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">Vestor AI Tutor</h3>
          <p className="text-[10px] text-emerald-400">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-700">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' as const }}
              className={cn(
                'flex gap-2',
                msg.role === 'user' ? 'justify-end' : 'justify-start',
              )}
            >
              {msg.role === 'vestor' && (
                <div className="w-7 h-7 rounded-full bg-purple-500/20 flex-shrink-0 flex items-center justify-center text-sm mt-1">
                  🦉
                </div>
              )}
              <div
                className={cn(
                  'max-w-[80%] rounded-xl px-3 py-2 text-sm',
                  msg.role === 'user'
                    ? 'bg-cyan-500/20 text-cyan-100 rounded-br-sm'
                    : 'bg-[#1a1a2e] text-gray-300 rounded-bl-sm',
                )}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2 items-center"
          >
            <div className="w-7 h-7 rounded-full bg-purple-500/20 flex-shrink-0 flex items-center justify-center text-sm">
              🦉
            </div>
            <div className="bg-[#1a1a2e] rounded-xl px-4 py-2 flex gap-1">
              <motion.span
                className="w-2 h-2 rounded-full bg-gray-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1, delay: 0 }}
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-gray-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-gray-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
              />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="pt-3 border-t border-[#1a1a2e]">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Vestor anything..."
            className="flex-1 bg-[#0a0a14] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={cn(
              'px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200',
              input.trim() && !isTyping
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/30'
                : 'bg-gray-800 text-gray-600 border border-gray-700 cursor-not-allowed',
            )}
          >
            Send
          </button>
        </div>
      </div>
    </Card>
  );
}

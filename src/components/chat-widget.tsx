'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Bot, Send, X, Loader2, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getAIResponse } from '@/ai/flows/personalizedContent';
import { Avatar, AvatarFallback } from './ui/avatar';
import { AnimatePresence, motion } from 'framer-motion';

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          sender: 'ai',
          text: "Hello! I'm Elisha's personal AI assistant. Ask me anything about his skills, projects, or experience!",
        },
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiResponseText = await getAIResponse(input);
    const aiMessage: Message = { sender: 'ai', text: aiResponseText };
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed bottom-24 right-4 sm:right-6 z-50"
          >
            <Card className="w-[calc(100vw-32px)] sm:w-96 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between bg-primary/10">
                <div className="flex items-center gap-3">
                  <Bot className="text-primary w-6 h-6" />
                  <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-96 p-4" ref={scrollAreaRef}>
                  <div className="flex flex-col gap-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-2.5 ${
                          message.sender === 'user' ? 'justify-end' : ''
                        }`}
                      >
                        {message.sender === 'ai' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              <Bot className="w-5 h-5" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={`flex flex-col w-full max-w-[320px] leading-1.5 p-3 border-border rounded-xl ${
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground rounded-br-none'
                              : 'bg-muted rounded-bl-none'
                          }`}
                        >
                          <p className="text-sm font-normal">{message.text}</p>
                        </div>
                        {message.sender === 'user' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>
                              <User className="w-5 h-5" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex items-start gap-2.5">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex items-center space-x-2 bg-muted p-3 rounded-xl rounded-bl-none">
                           <span className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse delay-0"></span>
                           <span className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse delay-200"></span>
                           <span className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse delay-400"></span>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <div className="flex w-full items-center gap-2">
                  <Input
                    type="text"
                    placeholder="Type a message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button
                    size="icon"
                    onClick={handleSend}
                    disabled={isLoading || input.trim() === ''}
                    className="bg-accent hover:bg-accent/90"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 text-accent-foreground" />
                    )}
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:right-6 z-50 w-16 h-16 rounded-full bg-primary hover:bg-primary/90 shadow-lg"
        aria-label="Toggle AI Chat"
      >
        <AnimatePresence>
        {isOpen ? (
          <motion.div initial={{scale: 0}} animate={{scale: 1, rotate: 180}} exit={{scale: 0, rotate: -180}}>
            <X className="h-8 w-8" />
          </motion.div>
        ) : (
          <motion.div initial={{scale: 0}} animate={{scale: 1, rotate: 0}} exit={{scale: 0, rotate: -180}}>
            <Bot className="h-8 w-8" />
          </motion.div>
        )}
        </AnimatePresence>
      </Button>
    </>
  );
}

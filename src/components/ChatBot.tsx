import { useState, useRef, useEffect } from 'react';
import { Send, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const ProjectCards = () => {
  const projects = [
    {
      id: 1,
      title: "TB Resistance Prediction",
      subtitle: "ML Research Project",
      description: "Machine learning model for predicting tuberculosis drug resistance using genomic data",
      color: "from-blue-600 to-purple-600",
      link: "https://github.com/rushya/tb-resistance-prediction"
    },
    {
      id: 2,
      title: "ECG Anomaly Detection",
      subtitle: "Health AI Tool",
      description: "Deep learning system for detecting cardiac anomalies in ECG signals",
      color: "from-green-500 to-teal-600",
      link: "https://github.com/rushya/ecg-anomaly-detection"
    },
    {
      id: 3,
      title: "Water Quality Monitor",
      subtitle: "Sustainability Project",
      description: "AI-powered system for detecting water contamination using sensor data",
      color: "from-orange-500 to-red-600",
      link: "https://github.com/rushya/water-quality-ai"
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">My Projects</h3>
      <div className="grid gap-4">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "block p-6 rounded-2xl text-white relative overflow-hidden",
              "bg-gradient-to-br", project.color,
              "hover:scale-105 transition-all duration-300",
              "shadow-lg hover:shadow-xl"
            )}
          >
            <div className="relative z-10">
              <div className="text-sm opacity-90 mb-1">{project.subtitle}</div>
              <h4 className="text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-sm opacity-90 mb-3">{project.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-75">Click to view</span>
                <ExternalLink size={16} className="opacity-75" />
              </div>
            </div>
            <div className="absolute inset-0 bg-black/10"></div>
          </a>
        ))}
      </div>
    </div>
  );
};

interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
  isRichContent?: boolean;
}

interface ChatBotProps {
  triggerPrompt?: string | null;
  onPromptProcessed?: () => void;
}

const ChatBot = ({ triggerPrompt, onPromptProcessed }: ChatBotProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle triggered prompts from navigation
  useEffect(() => {
    if (triggerPrompt && !isTyping) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        message: triggerPrompt,
        isUser: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      // Simulate AI thinking time
      setTimeout(() => {
        const responseData = getAIResponse(triggerPrompt);
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          message: responseData.message,
          isUser: false,
          timestamp: new Date(),
          isRichContent: responseData.isRichContent,
        };
        
        setMessages(prev => [...prev, aiResponse]);
        setIsTyping(false);
      }, 1000 + Math.random() * 1000);

      onPromptProcessed?.();
    }
  }, [triggerPrompt, isTyping, onPromptProcessed]);

  const getAIResponse = (userMessage: string): { message: string; isRichContent?: boolean } => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('who are you') || message.includes('who is rushya') || message.includes('about you')) {
      return {
        message: "I'm Rushya 👋, an AI developer working on impactful ML projects like TB resistance prediction, ECG anomaly detection, and more. I'm passionate about building real-world solutions at the intersection of machine learning, health, and sustainability."
      };
    }
    
    if (message.includes('skills') || message.includes('what can you do') || message.includes('technologies')) {
      return {
        message: "I specialize in Python, Machine Learning, Deep Learning, TensorFlow, PyTorch, Computer Vision, Natural Language Processing, and Web-based AI systems. I love working with medical data and creating solutions that make a real impact."
      };
    }
    
    if (message.includes('projects') || message.includes('work') || message.includes('portfolio')) {
      return {
        message: "projects",
        isRichContent: true
      };
    }
    
    if (message.includes('contact') || message.includes('reach') || message.includes('email') || message.includes('hire')) {
      return {
        message: "Feel free to reach out! You can use the contact section below or connect with me through the social links. I'm always open to discussing exciting AI projects and opportunities."
      };
    }
    
    if (message.includes('fun') || message.includes('hobbies') || message.includes('interests')) {
      return {
        message: "When I'm not coding, I love exploring new AI research papers, contributing to open-source projects, photography, and experimenting with the latest ML frameworks. I also enjoy teaching others about AI!"
      };
    }
    
    if (message.includes('intern') || message.includes('internship') || message.includes('opportunity')) {
      return {
        message: "Yes! I'm actively looking for internship opportunities where I can apply my AI skills to solve meaningful problems. I'm particularly interested in health-tech, sustainability, and cutting-edge AI research roles."
      };
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        message: "Hey there! 👋 I'm Rushya. Thanks for visiting my AI portfolio! Feel free to ask me anything about my projects, skills, or how we might work together."
      };
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return {
        message: "You're welcome! Happy to help. Is there anything specific about my AI work you'd like to know more about?"
      };
    }
    
    // Default response
    return {
      message: "That's an interesting question! I'd love to chat more about it. Feel free to ask me about my AI projects, skills, or how I can help with your next big idea. You can also explore the different sections of my portfolio!"
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const responseData = getAIResponse(inputValue);
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: responseData.message,
        isUser: false,
        timestamp: new Date(),
        isRichContent: responseData.isRichContent,
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Chat Messages */}
      {messages.length > 0 && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-6 mb-6 max-h-96 overflow-y-auto">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  message.isUser ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] px-4 py-3 rounded-2xl",
                    message.isUser
                      ? "bg-blue-500 text-white ml-4"
                      : "bg-gray-100 text-gray-700 mr-4"
                  )}
                >
                  {message.isRichContent && message.message === "projects" ? (
                    <ProjectCards />
                  ) : (
                    <p className="text-sm leading-relaxed">{message.message}</p>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-700 px-4 py-3 rounded-2xl mr-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {/* Chat Input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything..."
            className="w-full px-6 py-4 text-lg bg-transparent border-none outline-none placeholder:text-gray-400"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "w-10 h-10 rounded-xl",
              "flex items-center justify-center",
              "transition-all duration-200",
              inputValue.trim() && !isTyping
                ? "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            )}
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatBot;
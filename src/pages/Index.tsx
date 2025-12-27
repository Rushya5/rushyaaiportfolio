import { useState } from 'react';
import { User, Briefcase, Code, Heart, Mail } from 'lucide-react';
import ChatBot from '@/components/ChatBot';
import NavigationCard from '@/components/NavigationCard';
import CursorTrail from '@/components/CursorTrail';
import InternButton from '@/components/InternButton';
import BrainIcon from '@/components/BrainIcon';
import GitHubStarButton from '@/components/GitHubStarButton';
import Logo from '@/components/Logo';
import avatarImage from '@/assets/rushya-avatar.png';

const Index = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [triggerPrompt, setTriggerPrompt] = useState<string | null>(null);

  const navigationItems = [
    { id: 'me', label: 'Me', icon: <User size={20} className="text-blue-500" /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase size={20} className="text-green-500" /> },
    { id: 'skills', label: 'Skills', icon: <Code size={20} className="text-purple-500" /> },
    { id: 'fun', label: 'Fun', icon: <Heart size={20} className="text-pink-500" /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={20} className="text-orange-500" /> },
  ];

  const handleNavClick = (id: string) => {
    // Only trigger chatbot prompt, don't show section content
    const prompts = {
      me: "who are you",
      projects: "tell me about your projects",
      skills: "what are your skills",
      fun: "what do you do for fun",
      contact: "how can I contact you"
    };
    
    if (prompts[id as keyof typeof prompts]) {
      setTriggerPrompt(prompts[id as keyof typeof prompts]);
    }
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'me':
        return (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-float animate-fade-in overflow-hidden max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row">
              {/* Profile Image */}
              <div className="md:w-2/5 p-8 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
                <img 
                  src={avatarImage} 
                  alt="Rushya's Profile" 
                  className="w-48 h-48 md:w-64 md:h-64 rounded-2xl object-cover shadow-lg"
                />
              </div>
              
              {/* Profile Info */}
              <div className="md:w-3/5 p-8">
                <div className="mb-6">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Rushya</h1>
                  <div className="flex items-center gap-4 text-gray-600 mb-4">
                    <span>AI Developer</span>
                    <span>•</span>
                    <span>Student</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Hey 👋
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    I'm Rushya, an AI developer passionate about building real-world solutions at the intersection of 
                    machine learning, health, and sustainability. I'm working on impactful ML projects like TB resistance 
                    prediction, ECG anomaly detection, and water contamination systems.
                  </p>
                </div>
                
                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">AI</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Machine Learning</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">Health Tech</span>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">Research</span>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  I'm a passionate AI developer focused on creating meaningful impact through technology. 
                  Currently pursuing opportunities to apply my skills in cutting-edge AI research and development, 
                  particularly in health-tech and sustainable technology solutions.
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'projects':
        return (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-float animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 gradient-ai bg-clip-text text-transparent">Featured Projects</h3>
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-semibold text-primary mb-2">TB Resistance Prediction System</h4>
                <p className="text-sm text-muted-foreground">ML model for predicting tuberculosis drug resistance using genomic data.</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-semibold text-primary mb-2">ECG Anomaly Detection</h4>
                <p className="text-sm text-muted-foreground">Deep learning system for detecting cardiac anomalies in ECG signals.</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-semibold text-primary mb-2">Water Contamination Detection</h4>
                <p className="text-sm text-muted-foreground">AI-powered system for detecting water quality issues using sensor data.</p>
              </div>
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-float animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 gradient-ai bg-clip-text text-transparent">Technical Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-primary mb-2">Languages</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Python</li>
                  <li>JavaScript/TypeScript</li>
                  <li>R</li>
                  <li>SQL</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">AI/ML</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>TensorFlow</li>
                  <li>PyTorch</li>
                  <li>Computer Vision</li>
                  <li>NLP</li>
                </ul>
              </div>
            </div>
          </div>
        );
      
      case 'fun':
        return (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-float animate-fade-in">
            <h3 className="text-2xl font-bold mb-4 gradient-ai bg-clip-text text-transparent">Beyond Code</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When I'm not immersed in AI research, I love exploring the latest ML papers, contributing to 
              open-source projects, and experimenting with new frameworks.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I also enjoy photography, teaching others about AI, and staying curious about how technology 
              can make the world a better place.
            </p>
          </div>
        );
      
      case 'contact':
        return (
          <div id="contact" className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-float animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 gradient-ai bg-clip-text text-transparent">Let's Connect</h3>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I'm always excited to discuss AI projects, research opportunities, and ways to create 
                meaningful impact through technology.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:shadow-glow transition-all duration-200">
                  Email Me
                </button>
                <button className="px-4 py-2 bg-muted text-muted-foreground rounded-xl hover:bg-muted/80 transition-all duration-200">
                  LinkedIn
                </button>
                <button className="px-4 py-2 bg-muted text-muted-foreground rounded-xl hover:bg-muted/80 transition-all duration-200">
                  GitHub
                </button>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="bg-orb"></div>
      <div className="bg-orb"></div>
      <div className="bg-orb"></div>
      
      {/* Cursor Trail */}
      <CursorTrail />
      
      {/* Fixed Elements */}
      <InternButton />
      <BrainIcon />
      <GitHubStarButton />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl mx-auto text-center space-y-12">
          
          {/* Logo */}
          <div className="flex justify-center animate-fade-in">
            <Logo />
          </div>
          
          {/* Header */}
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg text-gray-600 font-medium">Hey, I'm Rushya 👋</p>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 tracking-tight">
              AI portfolio
            </h1>
          </div>
          
          {/* Avatar */}
          <div className="animate-float">
            <img 
              src={avatarImage} 
              alt="Rushya's Avatar" 
              className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full"
            />
          </div>
          
          {/* Chatbot */}
          <div className="animate-fade-in">
            <ChatBot triggerPrompt={triggerPrompt} onPromptProcessed={() => setTriggerPrompt(null)} />
          </div>
          
          {/* Navigation Cards */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in">
            {navigationItems.map((item) => (
              <NavigationCard
                key={item.id}
                icon={item.icon}
                label={item.label}
                onClick={() => handleNavClick(item.id)}
                isActive={false}
              />
            ))}
          </div>
          
          
        </div>
      </div>
    </div>
  );
};

export default Index;

import { Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

const BrainIcon = () => {
  return (
    <div className={cn(
      "fixed bottom-6 right-6 z-50",
      "w-12 h-12 rounded-full",
      "bg-primary text-primary-foreground",
      "flex items-center justify-center",
      "shadow-glow animate-float",
      "cursor-pointer",
      "transition-all duration-300",
      "hover:scale-110"
    )}>
      <Brain size={24} />
    </div>
  );
};

export default BrainIcon;
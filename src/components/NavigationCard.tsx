import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface NavigationCardProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  isActive?: boolean;
}

const NavigationCard = ({ icon, label, onClick, isActive = false }: NavigationCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative",
        "bg-white/90 backdrop-blur-sm",
        "rounded-2xl p-6",
        "border border-gray-200",
        "transition-all duration-200",
        "hover:shadow-lg hover:scale-105",
        "focus:outline-none focus:ring-2 focus:ring-blue-500/20",
        "min-w-[140px]",
        isActive && "shadow-lg ring-2 ring-blue-500/30 scale-105"
      )}
    >
      <div className="flex flex-col items-center space-y-3">
        <div className={cn(
          "p-3 rounded-xl transition-colors duration-200",
          isActive ? "bg-blue-50" : "bg-gray-50 group-hover:bg-blue-50"
        )}>
          {icon}
        </div>
        <span className={cn(
          "text-sm font-medium transition-colors duration-200",
          isActive ? "text-blue-600" : "text-gray-600 group-hover:text-blue-600"
        )}>
          {label}
        </span>
      </div>
    </button>
  );
};

export default NavigationCard;
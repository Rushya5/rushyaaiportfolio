import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const GitHubStarButton = () => {
  return (
    <div className="fixed top-6 right-6 z-50">
      <a
        href="https://github.com/rushya"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex items-center space-x-2",
          "bg-gray-900 text-white",
          "px-4 py-2 rounded-lg",
          "text-sm font-medium",
          "transition-all duration-200",
          "hover:bg-gray-800 hover:scale-105",
          "shadow-lg"
        )}
      >
        <Star size={16} />
        <span>Star</span>
        <span className="bg-gray-700 px-2 py-0.5 rounded text-xs">68</span>
      </a>
    </div>
  );
};

export default GitHubStarButton;
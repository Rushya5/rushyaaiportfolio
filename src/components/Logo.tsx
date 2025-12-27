import { cn } from '@/lib/utils';

const Logo = () => {
  return (
    <div className={cn(
      "w-12 h-12 rounded-xl",
      "bg-gray-900 text-white",
      "flex items-center justify-center",
      "transform rotate-45",
      "mb-8"
    )}>
      <div className="transform -rotate-45">
        <div className="w-6 h-6 bg-white rounded-sm"></div>
      </div>
    </div>
  );
};

export default Logo;
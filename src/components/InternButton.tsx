import { cn } from '@/lib/utils';

const InternButton = () => {
  const handleClick = () => {
    // Scroll to contact section or open contact modal
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed top-6 left-6 z-50",
        "px-4 py-2 rounded-full",
        "bg-accent text-accent-foreground",
        "text-sm font-medium",
        "shadow-float hover:shadow-glow",
        "transition-all duration-300",
        "hover:scale-105 hover:-translate-y-1",
        "animate-pulse",
        "border border-accent/20"
      )}
    >
      <span className="flex items-center space-x-2">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
        <span>Need an intern?</span>
      </span>
    </button>
  );
};

export default InternButton;
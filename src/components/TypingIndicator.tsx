import { Bot } from "lucide-react";

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 p-4 rounded-lg bg-card animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-hero pulse-glow">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-sm font-medium text-foreground">Ayvix IA</p>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;

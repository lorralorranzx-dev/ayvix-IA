import { MessageSquare, Clock } from "lucide-react";

interface ChatStatsProps {
  messageCount: number;
  sessionTime: string;
}

const ChatStats = ({ messageCount, sessionTime }: ChatStatsProps) => {
  return (
    <div className="flex items-center gap-4 px-4 py-2 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <MessageSquare className="w-3.5 h-3.5" />
        <span>{messageCount} mensagens</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5" />
        <span>{sessionTime}</span>
      </div>
    </div>
  );
};

export default ChatStats;

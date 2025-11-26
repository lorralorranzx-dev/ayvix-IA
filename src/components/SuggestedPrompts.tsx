import { Button } from "@/components/ui/button";
import { Lightbulb, Sparkles, Code, BookOpen } from "lucide-react";

interface SuggestedPromptsProps {
  onSelectPrompt: (prompt: string) => void;
}

const prompts = [
  {
    icon: Lightbulb,
    text: "Me ajude a criar um plano de estudos",
    category: "Educação"
  },
  {
    icon: Sparkles,
    text: "Crie uma história criativa sobre o futuro",
    category: "Criatividade"
  },
  {
    icon: Code,
    text: "Explique conceitos de programação",
    category: "Tecnologia"
  },
  {
    icon: BookOpen,
    text: "Resuma um artigo ou texto",
    category: "Resumo"
  }
];

const SuggestedPrompts = ({ onSelectPrompt }: SuggestedPromptsProps) => {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h3 className="text-sm font-medium text-muted-foreground text-center">
        Sugestões para começar
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {prompts.map((prompt, index) => {
          const Icon = prompt.icon;
          return (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 justify-start text-left hover-lift group"
              onClick={() => onSelectPrompt(prompt.text)}
            >
              <div className="flex items-start gap-3 w-full">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-gradient-hero flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1">
                    {prompt.category}
                  </div>
                  <div className="text-sm font-medium text-foreground line-clamp-2">
                    {prompt.text}
                  </div>
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default SuggestedPrompts;

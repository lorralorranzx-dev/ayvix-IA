import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, Sparkles, Zap, Shield, ArrowRight, Star, LogOut, User as UserIcon, Menu, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ChatInterface from "@/components/ChatInterface";
import ConversationHistory from "@/components/ConversationHistory";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const Index = () => {
  const [showChat, setShowChat] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    setShowChat(true);
    setSidebarOpen(false);
  };

  const handleNewConversation = () => {
    setSelectedConversationId(null);
    setShowChat(true);
    setSidebarOpen(false);
  };

  const handleConversationCreated = (id: string) => {
    setSelectedConversationId(id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center shadow-glow">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }
  if (showChat) {
    return <div className="flex flex-col h-screen bg-gradient-subtle">
        <header className="border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-soft">
          <div className="container flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover-lift">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <div className="flex flex-col h-full">
                    <div className="p-4 border-b border-border">
                      <h2 className="font-semibold text-lg mb-3">Histórico de Conversas</h2>
                      <Button 
                        onClick={handleNewConversation}
                        className="w-full bg-gradient-hero hover:opacity-90 text-white shadow-soft"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nova Conversa
                      </Button>
                    </div>
                    <ConversationHistory 
                      onSelectConversation={handleSelectConversation}
                      currentConversationId={selectedConversationId}
                    />
                  </div>
                </SheetContent>
              </Sheet>
              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left duration-500">
                <div className="w-8 h-8 bg-gradient-hero rounded-xl flex items-center justify-center shadow-glow">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                  Ayvix IA
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => {
                setShowChat(false);
                setSelectedConversationId(null);
              }} className="hover-lift">
                Voltar
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full hover-lift">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      <AvatarImage src={user?.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-gradient-hero text-white">
                        {user?.user_metadata?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass-effect">
                  <div className="flex items-center gap-2 p-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-gradient-hero text-white text-xs">
                        {user?.user_metadata?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{user?.user_metadata?.name || 'Usuário'}</span>
                      <span className="text-xs text-muted-foreground">{user?.email}</span>
                    </div>
                  </div>
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-hidden">
          <ChatInterface 
            conversationId={selectedConversationId || undefined}
            onConversationCreated={handleConversationCreated}
          />
        </main>
      </div>;
  }
  return <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="container relative px-4 py-24 md:py-32 mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-accent/20 animate-in fade-in slide-in-from-bottom-3 duration-700 hover-lift">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm font-medium text-accent">
                Tecnologia de IA Avançada • ayvix ia








      
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Conheça a{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Ayvix IA
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              Sua assistente virtual inteligente, pronta para responder suas perguntas
              e ajudar com suas necessidades de forma rápida e eficiente.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Button size="lg" onClick={() => {
                setShowChat(true);
                setSelectedConversationId(null);
              }} className="bg-gradient-hero hover:opacity-90 text-white shadow-glow transition-all hover:shadow-medium hover:scale-105 text-lg px-8 py-7 group">
                <MessageSquare className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Começar a Conversar
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => {
                  setShowChat(true);
                  setSidebarOpen(true);
                }}
                className="text-lg px-8 py-7 hover-lift"
              >
                Ver Histórico
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground animate-in fade-in duration-700 delay-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>Online 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                <span>Respostas em tempo real</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Por que escolher a Ayvix IA?
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              Tecnologia de ponta que combina inteligência artificial avançada com uma interface intuitiva
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[{
            icon: Zap,
            title: "Respostas Instantâneas",
            description: "Streaming em tempo real com a mais avançada tecnologia de IA do Google Gemini"
          }, {
            icon: Sparkles,
            title: "IA Inteligente",
            description: "Conversas naturais e contextuais que realmente entendem suas necessidades"
          }, {
            icon: Shield,
            title: "Seguro & Confiável",
            description: "Suas conversas são processadas com total segurança e privacidade garantida"
          }].map((feature, index) => {
            const Icon = feature.icon;
            return <div key={index} className="p-6 lg:p-8 rounded-2xl bg-card border border-border shadow-soft hover:shadow-medium transition-all duration-500 hover:-translate-y-2 group animate-in fade-in slide-in-from-bottom-5 duration-700" style={{
              animationDelay: `${index * 100}ms`
            }}>
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-hero rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-glow">
                    <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{
            value: "24/7",
            label: "Disponível"
          }, {
            value: "<1s",
            label: "Tempo de Resposta"
          }, {
            value: "100%",
            label: "Seguro"
          }, {
            value: "∞",
            label: "Possibilidades"
          }].map((stat, index) => <div key={index} className="text-center animate-in fade-in zoom-in duration-500" style={{
            animationDelay: `${index * 100}ms`
          }}>
                <div className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="relative rounded-3xl bg-gradient-hero p-12 md:p-16 text-center text-white shadow-glow overflow-hidden group">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute inset-0 shimmer" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-3 duration-700">
                Pronto para começar?
              </h2>
              <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                Experimente agora mesmo a Ayvix IA e descubra como uma assistente
                inteligente pode facilitar seu dia a dia
              </p>
              <Button size="lg" onClick={() => {
                setShowChat(true);
                setSelectedConversationId(null);
              }} className="bg-white text-primary hover:bg-white/90 shadow-medium text-lg px-8 py-7 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 hover:scale-105 transition-all group">
                <MessageSquare className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Iniciar Conversa Agora
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Ayvix IA. Desenvolvido com arthur



    </p>
        </div>
      </footer>
    </div>;
};
export default Index;
import { useState } from "react";
import { Send, Paperclip, TrendingUp, BarChart3, PieChart, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestionCards = [
  {
    icon: TrendingUp,
    title: "Análise Fundamentalista",
    description: "Faça uma análise fundamentalista completa da Apple (AAPL)",
    color: "text-primary"
  },
  {
    icon: BarChart3,
    title: "Comparação de ETFs",
    description: "Compare o desempenho de ETFs de tecnologia nos últimos 5 anos",
    color: "text-financial-positive"
  },
  {
    icon: PieChart,
    title: "Diversificação de Portfolio",
    description: "Como diversificar um portfolio de R$ 100.000?",
    color: "text-financial-negative"
  },
  {
    icon: DollarSign,
    title: "Análise de Dividend Yield",
    description: "Melhores ações com dividend yield acima de 6%",
    color: "text-accent"
  }
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: "Entendi sua solicitação. Vou analisar os dados disponíveis e fornecer uma análise detalhada com gráficos e métricas relevantes. Por favor, aguarde alguns instantes...",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  if (messages.length === 0) {
    return (
      <div className="flex flex-col h-full">
        {/* Empty State */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-2xl">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-primary">α</span>
            </div>
            <h1 className="text-3xl font-semibold text-foreground mb-4">
              Como posso te ajudar hoje?
            </h1>
            <p className="text-muted-foreground mb-8">
              Sou seu assistente especializado em análise financeira e investimentos. 
              Posso ajudar com análise de ativos, previsões de mercado e estratégias de investimento.
            </p>
            
            {/* Suggestion Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {suggestionCards.map((card, index) => (
                <Card 
                  key={index}
                  className="cursor-pointer hover:bg-accent/5 transition-smooth border-border/50"
                  onClick={() => handleSuggestionClick(card.description)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <card.icon className={`h-5 w-5 mt-1 ${card.color}`} />
                      <div className="text-left">
                        <h3 className="font-medium text-foreground mb-1">
                          {card.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua pergunta sobre investimentos, análise de ativos ou mercado financeiro..."
                className="min-h-[60px] pr-24 resize-none bg-card text-foreground placeholder:text-muted-foreground"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
              <div className="absolute right-2 bottom-2 flex gap-2">
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button 
                  size="icon" 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="h-8 w-8 bg-primary hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.type === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">α</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">Alpha Advisor</span>
                  </div>
                )}
                <Card className={`${
                  message.type === 'user' 
                    ? 'bg-primary text-primary-foreground ml-auto' 
                    : 'bg-card'
                }`}>
                  <CardContent className="p-4">
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </CardContent>
                </Card>
                <div className={`text-xs text-muted-foreground mt-1 ${
                  message.type === 'user' ? 'text-right' : 'text-left'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">α</span>
                </div>
                <span className="text-sm font-medium text-foreground">Alpha Advisor</span>
              </div>
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-75"></div>
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-150"></div>
                    </div>
                    <span className="text-sm text-muted-foreground">Pensando...</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite sua pergunta..."
              className="min-h-[60px] pr-24 resize-none bg-card text-foreground"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <div className="absolute right-2 bottom-2 flex gap-2">
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button 
                size="icon" 
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="h-8 w-8 bg-primary hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
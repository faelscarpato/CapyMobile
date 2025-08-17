import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function CapyChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '🐹 Olá! Sou a CapyIA, sua assistente pessoal! Pode me perguntar sobre qualquer assunto que eu te ajudo. O que você gostaria de saber?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Aqui seria integrado com a API do Google AI Studio
      // Por enquanto, vou simular respostas
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const responses = [
        "🤔 Interessante pergunta! Com base no que você mencionou, posso dizer que...",
        "💡 Ótima questão! Deixe-me explicar de forma simples:",
        "🎯 Perfeito! Vou te ajudar com isso. Aqui está minha análise:",
        "🚀 Adorei sua pergunta! Vamos explorar esse tema juntos:",
        "📚 Que tema fascinante! Aqui estão os pontos principais:"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `${randomResponse}\n\n${generateMockResponse(inputMessage)}`,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível enviar a mensagem. Verifique sua API Key nas configurações.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockResponse = (input: string) => {
    if (input.toLowerCase().includes('ia') || input.toLowerCase().includes('inteligência artificial')) {
      return "A Inteligência Artificial é uma tecnologia revolucionária que simula processos de inteligência humana. Ela funciona através de algoritmos de machine learning e deep learning, processando grandes quantidades de dados para reconhecer padrões e tomar decisões.\n\nPrincipais aplicações:\n• Assistentes virtuais\n• Análise de dados\n• Automação de processos\n• Reconhecimento de imagem e voz";
    }
    
    if (input.toLowerCase().includes('capivara')) {
      return "🐹 Ah, as capivaras! São os roedores mais zen do mundo! Conhecidas por sua tranquilidade e capacidade de se dar bem com todos os animais. No CapyUniverse, elas representam a sabedoria e a simplicidade - características perfeitas para uma IA amigável como eu!\n\nCuriosidades sobre capivaras:\n• São excelentes nadadoras\n• Vivem em grupos harmoniosos\n• São herbívoras e muito pacíficas\n• Inspiraram nosso design amigável!";
    }
    
    return `Com base na sua pergunta sobre "${input}", posso explicar que este é um tópico muito interessante! \n\nVou organizar uma resposta completa para você:\n\n1. **Contexto**: ${input.slice(0, 30)}... é um assunto relevante\n2. **Análise**: Existem diferentes perspectivas sobre isso\n3. **Conclusão**: É importante considerar todos os aspectos\n\nPrecisa de mais detalhes sobre algum ponto específico? 😊`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[600px]">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <Card className={`max-w-[80%] ${
              message.role === 'user' 
                ? 'bg-capy-purple/20 border-capy-purple/30' 
                : 'bg-capy-surface/80 border-white/20'
            }`}>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === 'user' 
                      ? 'bg-capy-purple' 
                      : 'bg-capy-orange'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-white whitespace-pre-line">
                      {message.content}
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                      {message.timestamp.toLocaleTimeString('pt-BR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <Card className="bg-capy-surface/80 border-white/20">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-capy-orange flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>CapyIA está pensando...</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="p-4 border-t border-white/20 bg-capy-surface/50">
        <div className="flex space-x-3">
          <Input
            placeholder="Digite sua mensagem..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-400"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="bg-capy-purple hover:bg-capy-purple/80"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-2 text-xs text-gray-400 text-center">
          💬 Converse sobre qualquer assunto • Powered by CapyIA
        </div>
      </div>
    </div>
  );
}
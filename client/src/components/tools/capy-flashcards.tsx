import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, BookOpen, RotateCcw, Plus, Brain, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Flashcard {
  id: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  learned: boolean;
}

export default function CapyFlashcards() {
  const [topic, setTopic] = useState("");
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [studyMode, setStudyMode] = useState(false);
  const { toast } = useToast();

  const generateFlashcards = async () => {
    if (!topic.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, insira um tópico para gerar flashcards.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      // Simulando geração de flashcards
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockFlashcards: Flashcard[] = [
        {
          id: '1',
          question: `O que é ${topic}?`,
          answer: `${topic} é um conceito fundamental que envolve múltiplos aspectos e aplicações práticas no dia a dia.`,
          difficulty: 'easy',
          learned: false
        },
        {
          id: '2',
          question: `Quais são as principais características de ${topic}?`,
          answer: `As principais características incluem: versatilidade, aplicabilidade prática, importância conceitual e relevância contemporânea.`,
          difficulty: 'medium',
          learned: false
        },
        {
          id: '3',
          question: `Como ${topic} se aplica na prática?`,
          answer: `Na prática, ${topic} pode ser aplicado através de metodologias específicas, ferramentas adequadas e processos bem definidos.`,
          difficulty: 'medium',
          learned: false
        },
        {
          id: '4',
          question: `Qual a importância de estudar ${topic}?`,
          answer: `Estudar ${topic} é essencial para desenvolver competências, ampliar conhecimentos e aplicar conceitos em situações reais.`,
          difficulty: 'easy',
          learned: false
        },
        {
          id: '5',
          question: `Quais são os desafios relacionados a ${topic}?`,
          answer: `Os principais desafios incluem: complexidade conceitual, aplicação prática, atualização constante e integração com outras áreas.`,
          difficulty: 'hard',
          learned: false
        }
      ];

      setFlashcards(mockFlashcards);
      setCurrentCardIndex(0);
      setIsFlipped(false);
      setStudyMode(true);
      
      toast({
        title: "Flashcards gerados!",
        description: `${mockFlashcards.length} cartões criados para ${topic}.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível gerar flashcards. Verifique sua API Key nas configurações.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const nextCard = () => {
    if (currentCardIndex < flashcards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
    }
  };

  const markAsLearned = (learned: boolean) => {
    const updatedFlashcards = [...flashcards];
    updatedFlashcards[currentCardIndex].learned = learned;
    setFlashcards(updatedFlashcards);
    
    if (learned) {
      toast({
        title: "Ótimo!",
        description: "Cartão marcado como aprendido.",
      });
    }
    
    // Auto advance to next card
    setTimeout(() => {
      if (currentCardIndex < flashcards.length - 1) {
        nextCard();
      }
    }, 500);
  };

  const resetStudy = () => {
    setStudyMode(false);
    setFlashcards([]);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setTopic("");
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'hard': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const learnedCount = flashcards.filter(card => card.learned).length;
  const progress = flashcards.length > 0 ? (learnedCount / flashcards.length) * 100 : 0;

  if (!studyMode) {
    return (
      <div className="space-y-6">
        {/* Generator Section */}
        <Card className="bg-capy-surface/80 border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-capy-purple" />
              Gerador de Flashcards
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Ex: JavaScript, História do Brasil, Matemática..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder-gray-400"
            />
            
            <Button
              onClick={generateFlashcards}
              disabled={isGenerating || !topic.trim()}
              className="w-full bg-capy-purple hover:bg-capy-purple/80"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Plus className="w-4 h-4 mr-2" />
              )}
              {isGenerating ? "Gerando Flashcards..." : "Gerar Flashcards"}
            </Button>
          </CardContent>
        </Card>

        {/* Info Section */}
        <Card className="bg-white/5 border-white/20">
          <CardContent className="pt-6">
            <h3 className="text-white font-semibold mb-3 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-capy-orange" />
              Como funciona:
            </h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Digite um tópico que você quer estudar</li>
              <li>• A IA gera flashcards personalizados automaticamente</li>
              <li>• Estude no seu ritmo com perguntas e respostas</li>
              <li>• Marque como aprendido para acompanhar progresso</li>
              <li>• Perfeito para revisão e memorização</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (flashcards.length === 0) return null;

  const currentCard = flashcards[currentCardIndex];

  return (
    <div className="space-y-6">
      {/* Progress Section */}
      <Card className="bg-gradient-to-r from-capy-purple/20 to-capy-blue/20 border-capy-purple/30">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-white">
              <h3 className="font-semibold">Estudando: {topic}</h3>
              <p className="text-sm text-gray-300">
                Cartão {currentCardIndex + 1} de {flashcards.length}
              </p>
            </div>
            <Button
              onClick={resetStudy}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Novo Tópico
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-300">
              <span>Progresso: {learnedCount}/{flashcards.length}</span>
              <span>{Math.round(progress)}% concluído</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-capy-purple h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flashcard */}
      <div className="perspective-1000">
        <div 
          className={`relative w-full h-80 transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={flipCard}
        >
          {/* Front of card */}
          <Card className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-capy-purple/20 to-capy-blue/20 border-capy-purple/30">
            <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(currentCard.difficulty)}`}>
                  {currentCard.difficulty === 'easy' ? 'Fácil' : 
                   currentCard.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-6">
                {currentCard.question}
              </h3>
              
              <p className="text-gray-400 text-sm">
                Toque para ver a resposta
              </p>
            </CardContent>
          </Card>

          {/* Back of card */}
          <Card className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-capy-orange/20 to-capy-purple/20 border-capy-orange/30">
            <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
              <h3 className="text-lg font-semibold text-white mb-4">
                Resposta:
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {currentCard.answer}
              </p>
              
              <p className="text-gray-400 text-xs">
                Toque para voltar à pergunta
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Learning Status */}
        {isFlipped && (
          <Card className="bg-white/5 border-white/20">
            <CardContent className="pt-6">
              <p className="text-white text-center mb-4">Você aprendeu este cartão?</p>
              <div className="flex space-x-3">
                <Button
                  onClick={() => markAsLearned(false)}
                  variant="outline"
                  className="flex-1 bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Ainda não
                </Button>
                <Button
                  onClick={() => markAsLearned(true)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Aprendi!
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex space-x-3">
          <Button
            onClick={prevCard}
            disabled={currentCardIndex === 0}
            variant="outline"
            className="flex-1 bg-white/10 border-white/20 text-white disabled:opacity-50"
          >
            ← Anterior
          </Button>
          <Button
            onClick={nextCard}
            disabled={currentCardIndex === flashcards.length - 1}
            variant="outline"
            className="flex-1 bg-white/10 border-white/20 text-white disabled:opacity-50"
          >
            Próximo →
          </Button>
        </div>
      </div>
    </div>
  );
}
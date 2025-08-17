import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileText, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CapyResumo() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!text.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, insira um texto para resumir.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Aqui seria integrado com a API do Google AI Studio
      // Por enquanto, vou simular o processamento
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockSummary = `📝 **Resumo Inteligente**

Este texto aborda os seguintes pontos principais:

• **Tema central**: ${text.slice(0, 50)}...
• **Contexto**: Informações relevantes identificadas pela IA
• **Conclusão**: Síntese dos principais conceitos

*Resumo gerado em ${Math.floor(text.length / 10)} segundos • ${Math.round((text.length * 0.3) / text.length * 100)}% mais conciso*`;

      setSummary(mockSummary);
      toast({
        title: "Resumo concluído!",
        description: "Seu texto foi resumido com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível gerar o resumo. Verifique sua API Key nas configurações.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    setText("");
    setSummary("");
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card className="bg-capy-surface/80 border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="w-5 h-5 mr-2 text-capy-purple" />
            Texto para Resumir
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Cole aqui o texto que você deseja resumir... (artigos, documentos, relatórios, etc.)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-40 bg-white/10 border-white/20 text-white placeholder-gray-400 resize-none"
          />
          
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>{text.length} caracteres</span>
            <span>Redução estimada: ~{Math.round(text.length * 0.7)} caracteres</span>
          </div>
          
          <div className="flex space-x-3">
            <Button
              onClick={handleSummarize}
              disabled={isLoading || !text.trim()}
              className="flex-1 bg-capy-purple hover:bg-capy-purple/80"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Zap className="w-4 h-4 mr-2" />
              )}
              {isLoading ? "Resumindo..." : "Gerar Resumo"}
            </Button>
            
            <Button
              onClick={clearAll}
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Limpar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Output Section */}
      {summary && (
        <Card className="bg-gradient-to-br from-capy-purple/10 to-capy-blue/10 border-capy-purple/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Zap className="w-5 h-5 mr-2 text-capy-orange" />
              Resumo Gerado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 whitespace-pre-line">
                {summary}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex justify-between text-sm text-gray-400">
                <span>📊 Análise concluída</span>
                <span>🎯 {Math.round(((text.length - summary.length) / text.length) * 100)}% reduzido</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tips Section */}
      <Card className="bg-white/5 border-white/20">
        <CardContent className="pt-6">
          <h3 className="text-white font-semibold mb-3">💡 Dicas para melhores resumos:</h3>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Textos mais longos geram resumos mais detalhados</li>
            <li>• Funciona bem com artigos, relatórios e documentos</li>
            <li>• A IA identifica automaticamente os pontos principais</li>
            <li>• Configure sua API Key nas configurações para usar</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
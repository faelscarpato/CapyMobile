import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { ArrowLeft, ExternalLink, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useFavorites } from "@/hooks/use-favorites";

export default function ToolDetail() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: tool, isLoading } = useQuery({
    queryKey: ["/api/tools", id],
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      "Jurídico": "bg-amber-500/20 text-amber-400 border-amber-500/50",
      "Educação": "bg-green-500/20 text-green-400 border-green-500/50",
      "Marketing": "bg-orange-500/20 text-orange-400 border-orange-500/50",
      "Produtividade": "bg-blue-500/20 text-blue-400 border-blue-500/50",
      "Saúde": "bg-emerald-500/20 text-emerald-400 border-emerald-500/50",
      "Dados": "bg-blue-500/20 text-blue-400 border-blue-500/50",
      "Chatbot": "bg-violet-500/20 text-violet-400 border-violet-500/50",
      "Carreira": "bg-pink-500/20 text-pink-400 border-pink-500/50",
      "Desenvolvimento": "bg-indigo-500/20 text-indigo-400 border-indigo-500/50",
      "Negócios": "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    };
    return colors[category as keyof typeof colors] || "bg-gray-500/20 text-gray-400 border-gray-500/50";
  };

  const handleUseTool = () => {
    if (tool?.endpoint) {
      // Navigate to tool or open in new tab
      window.open(`https://faelscarpato.github.io/capyuniverse${tool.endpoint}`, "_blank");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-bg">
        <header className="sticky top-0 z-50 bg-capy-dark/90 backdrop-blur-md border-b border-white/10 px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/")}
              className="w-10 h-10 rounded-full bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Skeleton className="h-6 w-32 bg-white/10" />
          </div>
        </header>
        
        <main className="px-4 py-6 pb-24">
          <div className="space-y-6">
            <Skeleton className="h-32 w-full rounded-2xl bg-white/10" />
            <Skeleton className="h-20 w-full rounded-2xl bg-white/10" />
            <Skeleton className="h-16 w-full rounded-2xl bg-white/10" />
          </div>
        </main>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Ferramenta não encontrada</h1>
          <p className="text-gray-400 mb-4">A ferramenta solicitada não existe ou foi removida</p>
          <Button onClick={() => setLocation("/")} className="bg-capy-purple hover:bg-capy-purple/80">
            Voltar ao Início
          </Button>
        </div>
      </div>
    );
  }

  const isToolFavorite = isFavorite(tool.id);

  return (
    <div className="min-h-screen gradient-bg">
      <header className="sticky top-0 z-50 bg-capy-dark/90 backdrop-blur-md border-b border-white/10 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/")}
              className="w-10 h-10 rounded-full bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">{tool.name}</h1>
              <p className="text-sm text-gray-400">{tool.category}</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleFavorite(tool.id)}
            className="w-10 h-10 rounded-full bg-white/10"
          >
            <Heart className={`w-5 h-5 ${isToolFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 pb-24 space-y-6">
        {/* Tool Hero Section */}
        <section className="card-gradient rounded-3xl p-8 border border-white/10 text-center">
          <div className={`w-20 h-20 bg-gradient-to-br ${tool.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
            <span className="text-4xl">{tool.icon}</span>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-3">{tool.name}</h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">{tool.description}</p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <Badge className={getCategoryColor(tool.category)}>
              {tool.category}
            </Badge>
            {tool.featured && (
              <Badge className="bg-capy-orange/20 text-capy-orange border-capy-orange/50">
                <Star className="w-3 h-3 mr-1" />
                Destaque
              </Badge>
            )}
          </div>

          <Button
            onClick={handleUseTool}
            className="bg-capy-purple hover:bg-capy-purple/80 px-8 py-3 text-lg font-semibold"
          >
            Usar Ferramenta
            <ExternalLink className="w-5 h-5 ml-2" />
          </Button>
        </section>

        {/* Tags Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/10 text-gray-300 border-white/20 capitalize"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Recursos</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-capy-purple rounded-full"></div>
              <span className="text-gray-300">Inteligência Artificial Avançada</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-capy-blue rounded-full"></div>
              <span className="text-gray-300">Interface Intuitiva</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-capy-orange rounded-full"></div>
              <span className="text-gray-300">Resultados Instantâneos</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-300">100% Gratuito</span>
            </div>
          </div>
        </section>

        {/* How to Use Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Como usar</h3>
          <div className="space-y-4">
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-capy-purple rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <div>
                <h4 className="text-white font-medium">Acesse a ferramenta</h4>
                <p className="text-gray-400 text-sm">Clique no botão "Usar Ferramenta" para começar</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-capy-blue rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <div>
                <h4 className="text-white font-medium">Configure sua API</h4>
                <p className="text-gray-400 text-sm">Insira sua chave da API se necessário</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-capy-orange rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <div>
                <h4 className="text-white font-medium">Use e aproveite</h4>
                <p className="text-gray-400 text-sm">Aproveite todos os recursos da ferramenta</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

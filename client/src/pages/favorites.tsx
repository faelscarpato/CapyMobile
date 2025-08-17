import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import ToolCard from "@/components/mobile/tool-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Favorites() {
  const [, setLocation] = useLocation();

  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ["/api/favorites"],
  });

  const handleToolClick = (toolId: string) => {
    setLocation(`/tool/${toolId}`);
  };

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
          <div>
            <h1 className="text-xl font-bold text-white">Favoritos</h1>
            <p className="text-sm text-gray-400">
              {isLoading ? "Carregando..." : `${favorites.length} ferramenta${favorites.length !== 1 ? 's' : ''} favorita${favorites.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 pb-24">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-2xl bg-white/10" />
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Nenhum favorito ainda</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-sm mx-auto">
              Adicione ferramentas aos seus favoritos para acessá-las rapidamente aqui
            </p>
            <Button onClick={() => setLocation("/")} className="bg-capy-purple hover:bg-capy-purple/80">
              Explorar Ferramentas
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((favorite: any) => (
              <ToolCard
                key={favorite.tool.id}
                tool={favorite.tool}
                variant="list"
                onClick={() => handleToolClick(favorite.tool.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

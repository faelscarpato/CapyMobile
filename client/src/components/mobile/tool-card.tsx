import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Tool } from "@shared/schema";
import { useFavorites } from "@/hooks/use-favorites";

interface ToolCardProps {
  tool: Tool;
  variant?: "grid" | "list";
  onClick?: () => void;
}

export default function ToolCard({ tool, variant = "grid", onClick }: ToolCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isToolFavorite = isFavorite(tool.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(tool.id);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "Jurídico": "bg-amber-500/20 text-amber-400",
      "Educação": "bg-green-500/20 text-green-400",
      "Marketing": "bg-orange-500/20 text-orange-400",
      "Produtividade": "bg-blue-500/20 text-blue-400",
      "Saúde": "bg-emerald-500/20 text-emerald-400",
      "Dados": "bg-blue-500/20 text-blue-400",
      "Chatbot": "bg-violet-500/20 text-violet-400",
      "Carreira": "bg-pink-500/20 text-pink-400",
      "Desenvolvimento": "bg-indigo-500/20 text-indigo-400",
      "Negócios": "bg-yellow-500/20 text-yellow-400",
    };
    return colors[category as keyof typeof colors] || "bg-gray-500/20 text-gray-400";
  };

  if (variant === "list") {
    return (
      <div 
        className="tool-card card-gradient rounded-2xl p-4 border border-white/10 cursor-pointer"
        onClick={onClick}
      >
        <div className="flex items-start space-x-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${tool.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
            <span className="text-xl">{tool.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h4 className="font-semibold text-white">{tool.name}</h4>
              {tool.featured && (
                <Badge className="bg-capy-orange/20 text-capy-orange border-capy-orange/50">
                  <Star className="w-3 h-3 mr-1" />
                  Exclusivo
                </Badge>
              )}
            </div>
            <p className="text-gray-300 text-sm mb-2">{tool.description}</p>
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              {tool.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="capitalize">{tag}</span>
              ))}
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleFavoriteClick}
            className="p-2 bg-white/10 rounded-lg hover:bg-white/20"
          >
            <Heart 
              className={`w-4 h-4 ${isToolFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} 
            />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="tool-card card-gradient rounded-2xl p-4 border border-white/10 cursor-pointer"
      onClick={onClick}
    >
      <div className="text-center">
        <div className={`w-12 h-12 bg-gradient-to-br ${tool.gradient} rounded-xl flex items-center justify-center mx-auto mb-3`}>
          <span className="text-xl">{tool.icon}</span>
        </div>
        <h4 className="font-semibold text-white text-sm mb-1">{tool.name}</h4>
        <p className="text-gray-400 text-xs mb-2 line-clamp-2">{tool.description}</p>
        <Badge className={`${getCategoryColor(tool.category)} text-xs`}>
          {tool.category}
        </Badge>
        {tool.featured && (
          <div className="mt-2">
            <Badge className="bg-capy-orange/20 text-capy-orange border-capy-orange/50 text-xs">
              Destaque
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}

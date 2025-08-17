import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ToolCard from "@/components/mobile/tool-card";
import type { Tool } from "@shared/schema";

export default function Categories() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: tools = [], isLoading } = useQuery({
    queryKey: ["/api/tools"],
  });

  // Group tools by category
  const categorizedTools = tools.reduce((acc: Record<string, Tool[]>, tool: Tool) => {
    if (!acc[tool.category]) {
      acc[tool.category] = [];
    }
    acc[tool.category].push(tool);
    return acc;
  }, {});

  const categories = Object.keys(categorizedTools).map(categoryName => ({
    name: categoryName,
    count: categorizedTools[categoryName].length,
    tools: categorizedTools[categoryName],
  }));

  const getCategoryIcon = (category: string) => {
    const icons = {
      "Jurídico": "⚖️",
      "Educação": "🎓",
      "Marketing": "📢",
      "Produtividade": "📈",
      "Saúde": "🏥",
      "Dados": "📊",
      "Chatbot": "💬",
      "Carreira": "💼",
      "Desenvolvimento": "💻",
      "Negócios": "🏢",
    };
    return icons[category as keyof typeof icons] || "🔧";
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "Jurídico": "from-amber-500 to-orange-600",
      "Educação": "from-green-500 to-emerald-600",
      "Marketing": "from-orange-500 to-red-600",
      "Produtividade": "from-blue-500 to-indigo-600",
      "Saúde": "from-emerald-500 to-teal-600",
      "Dados": "from-blue-500 to-indigo-600",
      "Chatbot": "from-violet-500 to-purple-600",
      "Carreira": "from-pink-500 to-rose-600",
      "Desenvolvimento": "from-indigo-500 to-blue-600",
      "Negócios": "from-yellow-500 to-orange-600",
    };
    return colors[category as keyof typeof colors] || "from-gray-500 to-gray-600";
  };

  const handleToolClick = (toolId: string) => {
    setLocation(`/tool/${toolId}`);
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
            <div>
              <h1 className="text-xl font-bold text-white">Categorias</h1>
              <p className="text-sm text-gray-400">Carregando...</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  if (selectedCategory) {
    const categoryTools = categorizedTools[selectedCategory] || [];
    
    return (
      <div className="min-h-screen gradient-bg">
        <header className="sticky top-0 z-50 bg-capy-dark/90 backdrop-blur-md border-b border-white/10 px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className="w-10 h-10 rounded-full bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">{selectedCategory}</h1>
              <p className="text-sm text-gray-400">{categoryTools.length} ferramentas</p>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 pb-24">
          <div className="grid grid-cols-2 gap-3">
            {categoryTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                variant="grid"
                onClick={() => handleToolClick(tool.id)}
              />
            ))}
          </div>
        </main>
      </div>
    );
  }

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
            <h1 className="text-xl font-bold text-white">Categorias</h1>
            <p className="text-sm text-gray-400">{categories.length} categorias disponíveis</p>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 pb-24">
        <div className="grid grid-cols-1 gap-4">
          {categories.map((category) => (
            <div
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className="card-gradient rounded-2xl p-6 border border-white/10 cursor-pointer hover:border-white/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${getCategoryColor(category.name)} rounded-2xl flex items-center justify-center`}>
                    <span className="text-2xl">{getCategoryIcon(category.name)}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                    <p className="text-gray-400 text-sm">
                      {category.count} ferramenta{category.count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-white/10 text-white">
                    {category.count}
                  </Badge>
                  <Grid3X3 className="w-5 h-5 text-gray-400" />
                </div>
              </div>
              
              {/* Preview of tools in category */}
              <div className="mt-4 flex space-x-2 overflow-x-auto hide-scrollbar">
                {category.tools.slice(0, 4).map((tool) => (
                  <div
                    key={tool.id}
                    className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br ${tool.gradient} rounded-lg flex items-center justify-center`}
                  >
                    <span className="text-sm">{tool.icon}</span>
                  </div>
                ))}
                {category.tools.length > 4 && (
                  <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-gray-400">+{category.tools.length - 4}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

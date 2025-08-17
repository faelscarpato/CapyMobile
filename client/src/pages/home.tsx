import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/mobile/header";
import SearchBar from "@/components/mobile/search-bar";
import CategoryFilter from "@/components/mobile/category-filter";
import ToolCard from "@/components/mobile/tool-card";
import FloatingActionButton from "@/components/mobile/floating-action-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Tool } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch tools data
  const { data: allTools = [], isLoading: isLoadingTools } = useQuery({
    queryKey: ["/api/tools"],
  });

  const { data: featuredTools = [], isLoading: isLoadingFeatured } = useQuery({
    queryKey: ["/api/tools/featured"],
  });

  // Filter tools based on search and category
  const filteredTools = allTools.filter((tool: Tool) => {
    const matchesSearch = searchQuery === "" || 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || tool.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleToolClick = (toolId: string) => {
    setLocation(`/tool/${toolId}`);
  };

  const handleQuickChatClick = () => {
    // Navigate to general chat tool
    setLocation("/tool/capychat");
  };

  if (isLoadingTools || isLoadingFeatured) {
    return (
      <div className="min-h-screen gradient-bg">
        <Header />
        <SearchBar onSearch={() => {}} />
        <main className="px-4 pb-24 space-y-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-2xl bg-white/10" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg relative">
      <Header />
      <SearchBar onSearch={setSearchQuery} />

      <main className="px-4 pb-24 space-y-6">
        {/* Welcome Section */}
        <section className="animate-fade-in">
          <div className="card-gradient rounded-3xl p-6 border border-white/10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-capy-orange rounded-lg flex items-center justify-center">
                <span className="text-lg">🚀</span>
              </div>
              <h2 className="text-lg font-semibold text-white">Bem-vindo de volta!</h2>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Explore mais de 50 ferramentas IA com a simpatia das capivaras mais futuristas do universo
            </p>
            <div className="flex items-center space-x-4 text-xs text-gray-400">
              <span className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Plataforma Ativa
              </span>
              <span>{allTools.length}+ Ferramentas</span>
            </div>
          </div>
        </section>

        {/* Featured Tools */}
        {searchQuery === "" && selectedCategory === "all" && (
          <section className="animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Em Destaque</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setLocation("/categories")}
                className="text-capy-purple hover:text-capy-purple/80"
              >
                Ver todos
              </Button>
            </div>
            
            <div className="space-y-3">
              {featuredTools.map((tool: Tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  variant="list"
                  onClick={() => handleToolClick(tool.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Category Filter */}
        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Tools Grid */}
        <section className="animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              {searchQuery ? "Resultados da Busca" : 
               selectedCategory === "all" ? "Todas as Ferramentas" : 
               `Categoria: ${selectedCategory}`}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>{filteredTools.length}</span>
              <span>ferramenta{filteredTools.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
          
          {filteredTools.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h4 className="text-lg font-medium text-white mb-2">Nenhuma ferramenta encontrada</h4>
              <p className="text-gray-400 text-sm">
                {searchQuery ? "Tente buscar por outros termos" : "Nenhuma ferramenta disponível nesta categoria"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredTools.map((tool: Tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  variant="grid"
                  onClick={() => handleToolClick(tool.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <FloatingActionButton onClick={handleQuickChatClick} />
    </div>
  );
}

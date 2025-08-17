import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", name: "Todas as Categorias" },
  { id: "Jurídico", name: "Jurídico" },
  { id: "Educação", name: "Educação" },
  { id: "Negócios", name: "Negócios" },
  { id: "Desenvolvimento", name: "Desenvolvimento" },
  { id: "Marketing", name: "Marketing" },
  { id: "Produtividade", name: "Produtividade" },
  { id: "Saúde", name: "Saúde" },
  { id: "Dados", name: "Dados" },
  { id: "Chatbot", name: "Chatbot" },
  { id: "Carreira", name: "Carreira" },
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <section className="animate-slide-up px-4 mb-6">
      <div className="flex items-center space-x-3 mb-4">
        <Filter className="w-5 h-5 text-capy-purple" />
        <h3 className="text-lg font-semibold text-white">Filtrar por Categoria</h3>
      </div>
      
      <Select value={selectedCategory} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full bg-capy-surface/80 border-white/20 text-white">
          <SelectValue placeholder="Selecione uma categoria" />
        </SelectTrigger>
        <SelectContent className="bg-capy-surface border-white/20">
          {categories.map((category) => (
            <SelectItem 
              key={category.id} 
              value={category.id}
              className="text-white hover:bg-white/10 focus:bg-white/10"
            >
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </section>
  );
}

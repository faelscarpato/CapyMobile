import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", name: "Todas" },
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
    <section className="animate-slide-up">
      <h3 className="text-lg font-semibold text-white mb-4">Categorias</h3>
      <ScrollArea className="w-full">
        <div className="flex space-x-3 pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category.id)}
              className={`flex-shrink-0 whitespace-nowrap ${
                selectedCategory === category.id
                  ? "bg-capy-purple border-capy-purple/50 text-white"
                  : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              }`}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </section>
  );
}

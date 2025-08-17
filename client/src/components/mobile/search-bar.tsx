import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onToggleFilters?: () => void;
}

export default function SearchBar({ onSearch, onToggleFilters }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className="px-4 mb-6 relative z-40">
      <div className="floating-search bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
        <div className="flex items-center px-4 py-3">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <Input
            type="text"
            placeholder="Buscar ferramentas IA..."
            value={query}
            onChange={handleInputChange}
            className="flex-1 bg-transparent text-white placeholder-gray-400 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          {onToggleFilters && (
            <Button
              size="sm"
              onClick={onToggleFilters}
              className="ml-2 p-2 bg-capy-purple rounded-lg hover:bg-capy-purple/80"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

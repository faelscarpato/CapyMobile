import { Home, Grid3X3, Heart, Settings } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: Grid3X3, label: "Categorias", path: "/categories" },
  { icon: Heart, label: "Favoritos", path: "/favorites" },
  { icon: Settings, label: "Configurações", path: "/settings" },
];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 bg-capy-surface/90 border-t border-white/10 px-4 py-2 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <Button
              key={item.path}
              variant="ghost"
              size="sm"
              onClick={() => setLocation(item.path)}
              className={`flex flex-col items-center py-2 px-3 ${
                isActive ? "text-capy-purple" : "text-gray-400 hover:text-white"
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}

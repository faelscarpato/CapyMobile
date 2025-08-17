import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="relative z-50 px-4 pt-12 pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-capy-orange rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">🐹</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">CapyUniverse</h1>
            <p className="text-xs text-gray-300">IA Premium</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button 
            size="sm" 
            variant="ghost" 
            className="w-10 h-10 bg-white/10 rounded-full backdrop-blur-md hover:bg-white/20"
          >
            <Bell className="w-5 h-5" />
          </Button>
          
          <Button 
            size="sm" 
            variant="ghost" 
            className="w-10 h-10 bg-white/10 rounded-full backdrop-blur-md hover:bg-white/20"
          >
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingActionButtonProps {
  onClick?: () => void;
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-20 right-4 w-14 h-14 bg-capy-orange hover:bg-capy-orange/80 rounded-full shadow-xl flex items-center justify-center z-40 animate-bounce-gentle"
    >
      <span className="text-2xl">🐹</span>
    </Button>
  );
}

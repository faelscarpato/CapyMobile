import type { Tool } from "@shared/schema";

export const toolsCategories = [
  "Todas",
  "Jurídico", 
  "Educação",
  "Marketing",
  "Produtividade",
  "Saúde",
  "Dados",
  "Chatbot",
  "Carreira",
  "Desenvolvimento",
  "Negócios"
];

export const categoryIcons = {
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

export const categoryColors = {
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

export function getCategoryIcon(category: string): string {
  return categoryIcons[category as keyof typeof categoryIcons] || "🔧";
}

export function getCategoryColor(category: string): string {
  return categoryColors[category as keyof typeof categoryColors] || "from-gray-500 to-gray-600";
}

export function getCategoryBadgeColor(category: string): string {
  const colors = {
    "Jurídico": "bg-amber-500/20 text-amber-400 border-amber-500/50",
    "Educação": "bg-green-500/20 text-green-400 border-green-500/50",
    "Marketing": "bg-orange-500/20 text-orange-400 border-orange-500/50",
    "Produtividade": "bg-blue-500/20 text-blue-400 border-blue-500/50",
    "Saúde": "bg-emerald-500/20 text-emerald-400 border-emerald-500/50",
    "Dados": "bg-blue-500/20 text-blue-400 border-blue-500/50",
    "Chatbot": "bg-violet-500/20 text-violet-400 border-violet-500/50",
    "Carreira": "bg-pink-500/20 text-pink-400 border-pink-500/50",
    "Desenvolvimento": "bg-indigo-500/20 text-indigo-400 border-indigo-500/50",
    "Negócios": "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  };
  return colors[category as keyof typeof colors] || "bg-gray-500/20 text-gray-400 border-gray-500/50";
}

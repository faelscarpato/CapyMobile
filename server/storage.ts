import { type User, type InsertUser, type Tool, type InsertTool, type Favorite, type InsertFavorite } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTools(): Promise<Tool[]>;
  getTool(id: string): Promise<Tool | undefined>;
  getToolsByCategory(category: string): Promise<Tool[]>;
  getFeaturedTools(): Promise<Tool[]>;
  searchTools(query: string): Promise<Tool[]>;
  
  getUserFavorites(userId: string): Promise<Favorite[]>;
  addFavorite(favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(userId: string, toolId: string): Promise<boolean>;
  isFavorite(userId: string, toolId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tools: Map<string, Tool>;
  private favorites: Map<string, Favorite>;

  constructor() {
    this.users = new Map();
    this.tools = new Map();
    this.favorites = new Map();
    this.initializeTools();
  }

  private initializeTools() {
    const toolsData: Tool[] = [
      {
        id: "capyresumo",
        name: "CapyResumo",
        description: "Resuma qualquer texto ou documento em segundos com IA avançada",
        category: "Produtividade",
        icon: "📄",
        gradient: "from-blue-500 to-purple-600",
        tags: ["resumo", "texto", "documento", "ia"],
        featured: true,
        endpoint: "/api/tools/capyresumo",
        isActive: true,
      },
      {
        id: "capyexplica",
        name: "CapyExplica",
        description: "Entenda conceitos complexos de forma simples e didática",
        category: "Educação",
        icon: "🧠",
        gradient: "from-green-500 to-blue-600",
        tags: ["explicação", "educação", "conceitos"],
        featured: true,
        endpoint: "/api/tools/capyexplica",
        isActive: true,
      },
      {
        id: "capyflashcards",
        name: "CapyFlashcards",
        description: "Crie flashcards personalizados para maximizar seu aprendizado",
        category: "Educação",
        icon: "🎯",
        gradient: "from-purple-500 to-pink-600",
        tags: ["flashcards", "estudo", "memorização"],
        featured: true,
        endpoint: "/api/tools/capyflashcards",
        isActive: true,
      },
      {
        id: "capybranding",
        name: "CapyBranding",
        description: "Identidade visual e branding inteligente",
        category: "Marketing",
        icon: "🎨",
        gradient: "from-orange-500 to-red-600",
        tags: ["branding", "design", "identidade"],
        featured: false,
        endpoint: "/api/tools/capybranding",
        isActive: true,
      },
      {
        id: "capybula",
        name: "Bulário IA",
        description: "Informações inteligentes sobre medicamentos",
        category: "Saúde",
        icon: "💊",
        gradient: "from-emerald-500 to-teal-600",
        tags: ["medicamentos", "saúde", "bulário"],
        featured: false,
        endpoint: "/api/tools/capybula",
        isActive: true,
      },
      {
        id: "capychart",
        name: "Dashboard IA",
        description: "Visualização inteligente de dados",
        category: "Dados",
        icon: "📊",
        gradient: "from-blue-500 to-indigo-600",
        tags: ["dashboard", "dados", "visualização"],
        featured: false,
        endpoint: "/api/tools/capychart",
        isActive: true,
      },
      {
        id: "capychat",
        name: "Chat Geral",
        description: "Converse sobre qualquer tópico",
        category: "Chatbot",
        icon: "💬",
        gradient: "from-violet-500 to-purple-600",
        tags: ["chat", "conversa", "geral"],
        featured: false,
        endpoint: "/api/tools/capychat",
        isActive: true,
      },
      {
        id: "capyclt",
        name: "CapyCLT",
        description: "Leis trabalhistas inteligentes",
        category: "Jurídico",
        icon: "⚖️",
        gradient: "from-amber-500 to-orange-600",
        tags: ["clt", "trabalhista", "jurídico"],
        featured: false,
        endpoint: "/api/tools/capyclt",
        isActive: true,
      },
      {
        id: "capycurriculo",
        name: "Otimizador CV",
        description: "Melhore seu currículo com IA",
        category: "Carreira",
        icon: "📋",
        gradient: "from-pink-500 to-rose-600",
        tags: ["currículo", "cv", "carreira"],
        featured: false,
        endpoint: "/api/tools/capycurriculo",
        isActive: true,
      },
    ];

    toolsData.forEach(tool => {
      this.tools.set(tool.id, tool);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      preferences: insertUser.preferences || { theme: 'dark', notifications: true, language: 'pt-BR' },
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getTools(): Promise<Tool[]> {
    return Array.from(this.tools.values()).filter(tool => tool.isActive);
  }

  async getTool(id: string): Promise<Tool | undefined> {
    return this.tools.get(id);
  }

  async getToolsByCategory(category: string): Promise<Tool[]> {
    return Array.from(this.tools.values()).filter(
      tool => tool.isActive && tool.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getFeaturedTools(): Promise<Tool[]> {
    return Array.from(this.tools.values()).filter(
      tool => tool.isActive && tool.featured
    );
  }

  async searchTools(query: string): Promise<Tool[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.tools.values()).filter(tool =>
      tool.isActive && (
        tool.name.toLowerCase().includes(lowercaseQuery) ||
        tool.description.toLowerCase().includes(lowercaseQuery) ||
        tool.category.toLowerCase().includes(lowercaseQuery) ||
        tool.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
      )
    );
  }

  async getUserFavorites(userId: string): Promise<Favorite[]> {
    return Array.from(this.favorites.values()).filter(
      favorite => favorite.userId === userId
    );
  }

  async addFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const id = randomUUID();
    const favorite: Favorite = {
      ...insertFavorite,
      id,
      createdAt: new Date(),
    };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async removeFavorite(userId: string, toolId: string): Promise<boolean> {
    const favorite = Array.from(this.favorites.values()).find(
      f => f.userId === userId && f.toolId === toolId
    );
    if (favorite) {
      this.favorites.delete(favorite.id);
      return true;
    }
    return false;
  }

  async isFavorite(userId: string, toolId: string): Promise<boolean> {
    return Array.from(this.favorites.values()).some(
      f => f.userId === userId && f.toolId === toolId
    );
  }
}

export const storage = new MemStorage();

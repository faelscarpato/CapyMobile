import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFavoriteSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Tools routes
  app.get("/api/tools", async (req, res) => {
    try {
      const tools = await storage.getTools();
      res.json(tools);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tools" });
    }
  });

  app.get("/api/tools/featured", async (req, res) => {
    try {
      const tools = await storage.getFeaturedTools();
      res.json(tools);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured tools" });
    }
  });

  app.get("/api/tools/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const tools = await storage.getToolsByCategory(category);
      res.json(tools);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tools by category" });
    }
  });

  app.get("/api/tools/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') {
        return res.status(400).json({ message: "Search query required" });
      }
      const tools = await storage.searchTools(q);
      res.json(tools);
    } catch (error) {
      res.status(500).json({ message: "Failed to search tools" });
    }
  });

  app.get("/api/tools/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const tool = await storage.getTool(id);
      if (!tool) {
        return res.status(404).json({ message: "Tool not found" });
      }
      res.json(tool);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tool" });
    }
  });

  // Favorites routes (mock user for demo)
  const mockUserId = "demo-user-123";

  app.get("/api/favorites", async (req, res) => {
    try {
      const favorites = await storage.getUserFavorites(mockUserId);
      const favoriteTools = await Promise.all(
        favorites.map(async (fav) => {
          const tool = await storage.getTool(fav.toolId);
          return { ...fav, tool };
        })
      );
      res.json(favoriteTools.filter(f => f.tool));
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post("/api/favorites", async (req, res) => {
    try {
      const favoriteData = insertFavoriteSchema.parse({
        userId: mockUserId,
        toolId: req.body.toolId,
      });
      
      // Check if already favorited
      const isAlreadyFavorite = await storage.isFavorite(favoriteData.userId, favoriteData.toolId);
      if (isAlreadyFavorite) {
        return res.status(400).json({ message: "Tool already in favorites" });
      }

      const favorite = await storage.addFavorite(favoriteData);
      res.status(201).json(favorite);
    } catch (error) {
      res.status(400).json({ message: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites/:toolId", async (req, res) => {
    try {
      const { toolId } = req.params;
      const success = await storage.removeFavorite(mockUserId, toolId);
      if (!success) {
        return res.status(404).json({ message: "Favorite not found" });
      }
      res.json({ message: "Favorite removed" });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  app.get("/api/favorites/:toolId/check", async (req, res) => {
    try {
      const { toolId } = req.params;
      const isFavorite = await storage.isFavorite(mockUserId, toolId);
      res.json({ isFavorite });
    } catch (error) {
      res.status(500).json({ message: "Failed to check favorite status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

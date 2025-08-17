import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function useFavorites() {
  const { toast } = useToast();

  const { data: favorites = [] } = useQuery({
    queryKey: ["/api/favorites"],
  });

  const addFavoriteMutation = useMutation({
    mutationFn: async (toolId: string) => {
      const response = await apiRequest("POST", "/api/favorites", { toolId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      toast({
        title: "Adicionado aos favoritos",
        description: "Ferramenta adicionada aos seus favoritos.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Não foi possível adicionar aos favoritos.",
        variant: "destructive",
      });
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: async (toolId: string) => {
      const response = await apiRequest("DELETE", `/api/favorites/${toolId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      toast({
        title: "Removido dos favoritos",
        description: "Ferramenta removida dos seus favoritos.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Não foi possível remover dos favoritos.",
        variant: "destructive",
      });
    },
  });

  const isFavorite = (toolId: string) => {
    return favorites.some((fav: any) => fav.toolId === toolId);
  };

  const toggleFavorite = (toolId: string) => {
    if (isFavorite(toolId)) {
      removeFavoriteMutation.mutate(toolId);
    } else {
      addFavoriteMutation.mutate(toolId);
    }
  };

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    isLoading: addFavoriteMutation.isPending || removeFavoriteMutation.isPending,
  };
}

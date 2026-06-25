import { useAppContext } from "../context/AppContext";

export function useCategoriaViewModel() {
  const {
    categorias,
    loading,
    errors,
    refreshCategorias,
    addCategoria,
    updateCategoria,
    deleteCategoria,
    getCategoriaById,
  } = useAppContext();

  return {
    categorias,
    loading: loading.categorias,
    error: errors.categorias,
    refreshCategorias,
    addCategoria,
    updateCategoria,
    deleteCategoria,
    getCategoriaById,
  };
}

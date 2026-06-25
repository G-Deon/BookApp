import { useAppContext } from "../context/AppContext";

export function useLivroViewModel() {
  const {
    livros,
    autores,
    categorias,
    loading,
    errors,
    refreshLivros,
    addLivro,
    updateLivro,
    deleteLivro,
    getLivroById,
  } = useAppContext();

  return {
    livros,
    autores,
    categorias,
    loading: loading.livros,
    error: errors.livros,
    refreshLivros,
    addLivro,
    updateLivro,
    deleteLivro,
    getLivroById,
  };
}

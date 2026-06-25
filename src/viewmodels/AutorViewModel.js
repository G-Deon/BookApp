import { useAppContext } from "../context/AppContext";

export function useAutorViewModel() {
  const {
    autores,
    loading,
    errors,
    refreshAutores,
    addAutor,
    updateAutor,
    deleteAutor,
    getAutorById,
  } = useAppContext();

  return {
    autores,
    loading: loading.autores,
    error: errors.autores,
    refreshAutores,
    addAutor,
    updateAutor,
    deleteAutor,
    getAutorById,
  };
}

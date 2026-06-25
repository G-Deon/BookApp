import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Platform, ToastAndroid } from "react-native";

import { Snackbar } from "../components/Snackbar";
import { AutorDAO } from "../database/AutorDAO";
import { CategoriaDAO } from "../database/CategoriaDAO";
import { initializeDatabase } from "../database/database";
import { LivroDAO } from "../database/LivroDAO";

const AppContext = createContext(null);

const emptyLoadingState = { autores: false, categorias: false, livros: false };
const emptyErrorState = { autores: "", categorias: "", livros: "" };

export function AppProvider({ children }) {
  const daosRef = useRef({ autor: null, categoria: null, livro: null });
  const [ready, setReady] = useState(false);
  const [bootLoading, setBootLoading] = useState(true);
  const [bootError, setBootError] = useState("");
  const [loading, setLoading] = useState(emptyLoadingState);
  const [errors, setErrors] = useState(emptyErrorState);
  const [autores, setAutores] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [livros, setLivros] = useState([]);
  const [feedback, setFeedback] = useState({
    visible: false,
    message: "",
    type: "success",
  });

  const dismissFeedback = useCallback(
    () => setFeedback({ visible: false, message: "", type: "success" }),
    [],
  );

  const notify = useCallback((message, type = "success") => {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.SHORT);
      return;
    }

    setFeedback({ visible: true, message, type });
  }, []);

  const withEntityLoading = useCallback(
    async (entity, task) => {
      setLoading((current) => ({ ...current, [entity]: true }));
      try {
        return await task();
      } catch (error) {
        const message = error?.message ?? "Erro inesperado";
        setErrors((current) => ({ ...current, [entity]: message }));
        notify(message, "error");
        throw error;
      } finally {
        setLoading((current) => ({ ...current, [entity]: false }));
      }
    },
    [notify],
  );

  const refreshAutores = useCallback(
    async () =>
      withEntityLoading("autores", async () => {
        const items = await daosRef.current.autor.getAll();
        setAutores(items);
        setErrors((current) => ({ ...current, autores: "" }));
        return items;
      }),
    [withEntityLoading],
  );

  const refreshCategorias = useCallback(
    async () =>
      withEntityLoading("categorias", async () => {
        const items = await daosRef.current.categoria.getAll();
        setCategorias(items);
        setErrors((current) => ({ ...current, categorias: "" }));
        return items;
      }),
    [withEntityLoading],
  );

  const refreshLivros = useCallback(
    async () =>
      withEntityLoading("livros", async () => {
        const items = await daosRef.current.livro.getAll();
        setLivros(items);
        setErrors((current) => ({ ...current, livros: "" }));
        return items;
      }),
    [withEntityLoading],
  );

  const refreshAll = useCallback(async () => {
    await Promise.all([refreshAutores(), refreshCategorias(), refreshLivros()]);
  }, [refreshAutores, refreshCategorias, refreshLivros]);

  const bootstrap = useCallback(async () => {
    setBootLoading(true);
    setBootError("");
    try {
      const db = await initializeDatabase();
      daosRef.current = {
        autor: new AutorDAO(db),
        categoria: new CategoriaDAO(db),
        livro: new LivroDAO(db),
      };
      await refreshAll();
      setReady(true);
    } catch (error) {
      setReady(false);
      setBootError(error?.message ?? "Falha ao inicializar o banco");
    } finally {
      setBootLoading(false);
    }
  }, [refreshAll]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const retryBootstrap = useCallback(() => {
    bootstrap();
  }, [bootstrap]);

  const addAutor = useCallback(
    async (autor) => {
      await daosRef.current.autor.insert(autor);
      await refreshAutores();
      notify("Autor salvo!", "success");
    },
    [notify, refreshAutores],
  );

  const updateAutor = useCallback(
    async (autor) => {
      await daosRef.current.autor.update(autor);
      await refreshAutores();
      notify("Autor atualizado!", "success");
    },
    [notify, refreshAutores],
  );

  const deleteAutor = useCallback(
    async (id) => {
      await daosRef.current.autor.delete(id);
      await refreshAutores();
      await refreshLivros();
      notify("Autor excluído!", "success");
    },
    [notify, refreshAutores, refreshLivros],
  );

  const getAutorById = useCallback(
    (id) => daosRef.current.autor.getById(id),
    [],
  );

  const addCategoria = useCallback(
    async (categoria) => {
      await daosRef.current.categoria.insert(categoria);
      await refreshCategorias();
      notify("Categoria salva!", "success");
    },
    [notify, refreshCategorias],
  );

  const updateCategoria = useCallback(
    async (categoria) => {
      await daosRef.current.categoria.update(categoria);
      await refreshCategorias();
      notify("Categoria atualizada!", "success");
    },
    [notify, refreshCategorias],
  );

  const deleteCategoria = useCallback(
    async (id) => {
      await daosRef.current.categoria.delete(id);
      await refreshCategorias();
      await refreshLivros();
      notify("Categoria excluída!", "success");
    },
    [notify, refreshCategorias, refreshLivros],
  );

  const getCategoriaById = useCallback(
    (id) => daosRef.current.categoria.getById(id),
    [],
  );

  const addLivro = useCallback(
    async (livro) => {
      await daosRef.current.livro.insert(livro);
      await refreshLivros();
      notify("Livro salvo!", "success");
    },
    [notify, refreshLivros],
  );

  const updateLivro = useCallback(
    async (livro) => {
      await daosRef.current.livro.update(livro);
      await refreshLivros();
      notify("Livro atualizado!", "success");
    },
    [notify, refreshLivros],
  );

  const deleteLivro = useCallback(
    async (id) => {
      await daosRef.current.livro.delete(id);
      await refreshLivros();
      notify("Livro excluído!", "success");
    },
    [notify, refreshLivros],
  );

  const getLivroById = useCallback(
    (id) => daosRef.current.livro.getById(id),
    [],
  );

  const value = useMemo(
    () => ({
      ready,
      bootLoading,
      bootError,
      retryBootstrap,
      autores,
      categorias,
      livros,
      loading,
      errors,
      refreshAll,
      refreshAutores,
      refreshCategorias,
      refreshLivros,
      addAutor,
      updateAutor,
      deleteAutor,
      getAutorById,
      addCategoria,
      updateCategoria,
      deleteCategoria,
      getCategoriaById,
      addLivro,
      updateLivro,
      deleteLivro,
      getLivroById,
      notify,
    }),
    [
      ready,
      bootLoading,
      bootError,
      retryBootstrap,
      autores,
      categorias,
      livros,
      loading,
      errors,
      refreshAll,
      refreshAutores,
      refreshCategorias,
      refreshLivros,
      addAutor,
      updateAutor,
      deleteAutor,
      getAutorById,
      addCategoria,
      updateCategoria,
      deleteCategoria,
      getCategoriaById,
      addLivro,
      updateLivro,
      deleteLivro,
      getLivroById,
      notify,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {Platform.OS !== "android" ? (
        <Snackbar
          visible={feedback.visible}
          message={feedback.message}
          type={feedback.type}
          onDismiss={dismissFeedback}
        />
      ) : null}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext deve ser usado dentro de AppProvider");
  }
  return context;
}

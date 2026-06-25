import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "biblioapp.db";

const CREATE_SCHEMA_SQL = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS autores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  nacionalidade TEXT,
  ativo INTEGER DEFAULT 1
);
CREATE TABLE IF NOT EXISTS categorias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  descricao TEXT,
  favorita INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS livros (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  ano INTEGER,
  lido INTEGER DEFAULT 0,
  id_autor INTEGER,
  id_categoria INTEGER,
  FOREIGN KEY (id_autor) REFERENCES autores(id) ON UPDATE CASCADE ON DELETE SET NULL,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id) ON UPDATE CASCADE ON DELETE SET NULL
);
`;

const AUTHOR_SEED = [
  { nome: "Jorge Amado", nacionalidade: "Brasileira", ativo: 1 },
  {
    nome: "Clarice Lispector",
    nacionalidade: "Ucraniana/Brasileira",
    ativo: 1,
  },
  { nome: "Machado de Assis", nacionalidade: "Brasileira", ativo: 1 },
];

const CATEGORY_SEED = [
  {
    nome: "Clássicos",
    descricao: "Obras essenciais da literatura",
    favorita: 1,
  },
  { nome: "Ficção", descricao: "Romances e narrativas criativas", favorita: 0 },
  { nome: "Biografias", descricao: "Histórias de vida e perfis", favorita: 0 },
];

const BOOK_SEED = [
  {
    titulo: "Capitães da Areia",
    ano: 1937,
    lido: 1,
    autor: "Jorge Amado",
    categoria: "Clássicos",
  },
  {
    titulo: "A Hora da Estrela",
    ano: 1977,
    lido: 1,
    autor: "Clarice Lispector",
    categoria: "Ficção",
  },
  {
    titulo: "Dom Casmurro",
    ano: 1899,
    lido: 0,
    autor: "Machado de Assis",
    categoria: "Clássicos",
  },
];

let databasePromise = null;

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return databasePromise;
}

async function seedIfNeeded(db) {
  const autoresCount = await db.getFirstAsync(
    "SELECT COUNT(*) AS total FROM autores",
  );
  if (Number(autoresCount?.total ?? 0) === 0) {
    for (const autor of AUTHOR_SEED) {
      await db.runAsync(
        "INSERT INTO autores (nome, nacionalidade, ativo) VALUES (?, ?, ?)",
        autor.nome,
        autor.nacionalidade,
        autor.ativo,
      );
    }
  }

  const categoriasCount = await db.getFirstAsync(
    "SELECT COUNT(*) AS total FROM categorias",
  );
  if (Number(categoriasCount?.total ?? 0) === 0) {
    for (const categoria of CATEGORY_SEED) {
      await db.runAsync(
        "INSERT INTO categorias (nome, descricao, favorita) VALUES (?, ?, ?)",
        categoria.nome,
        categoria.descricao,
        categoria.favorita,
      );
    }
  }

  const livrosCount = await db.getFirstAsync(
    "SELECT COUNT(*) AS total FROM livros",
  );
  if (Number(livrosCount?.total ?? 0) === 0) {
    for (const livro of BOOK_SEED) {
      const autor = await db.getFirstAsync(
        "SELECT id FROM autores WHERE nome = ?",
        livro.autor,
      );
      const categoria = await db.getFirstAsync(
        "SELECT id FROM categorias WHERE nome = ?",
        livro.categoria,
      );
      await db.runAsync(
        "INSERT INTO livros (titulo, ano, lido, id_autor, id_categoria) VALUES (?, ?, ?, ?, ?)",
        livro.titulo,
        livro.ano,
        livro.lido,
        autor?.id ?? null,
        categoria?.id ?? null,
      );
    }
  }
}

export async function initializeDatabase() {
  const db = await getDatabase();
  await db.execAsync("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  await db.execAsync(CREATE_SCHEMA_SQL);
  await seedIfNeeded(db);
  return db;
}

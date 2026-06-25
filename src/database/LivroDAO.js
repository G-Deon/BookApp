import { Livro } from "../models/Livro";

export class LivroDAO {
  constructor(db) {
    this.db = db;
  }

  mapRow(row) {
    return new Livro({
      id: row.id,
      titulo: row.titulo,
      ano: row.ano,
      lido: row.lido,
      idAutor: row.id_autor,
      idCategoria: row.id_categoria,
      autorNome: row.autorNome ?? "",
      categoriaNome: row.categoriaNome ?? "",
    });
  }

  async getAll() {
    try {
      const rows = await this.db.getAllAsync(`
        SELECT livros.id, livros.titulo, livros.ano, livros.lido, livros.id_autor, livros.id_categoria,
               autores.nome AS autorNome, categorias.nome AS categoriaNome
        FROM livros
        LEFT JOIN autores ON autores.id = livros.id_autor
        LEFT JOIN categorias ON categorias.id = livros.id_categoria
        ORDER BY livros.titulo COLLATE NOCASE ASC
      `);
      return rows.map((row) => this.mapRow(row));
    } catch (error) {
      throw new Error(`Erro ao buscar livros: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const row = await this.db.getFirstAsync(
        `
        SELECT livros.id, livros.titulo, livros.ano, livros.lido, livros.id_autor, livros.id_categoria,
               autores.nome AS autorNome, categorias.nome AS categoriaNome
        FROM livros
        LEFT JOIN autores ON autores.id = livros.id_autor
        LEFT JOIN categorias ON categorias.id = livros.id_categoria
        WHERE livros.id = ?
      `,
        id,
      );
      return row ? this.mapRow(row) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar livro: ${error.message}`);
    }
  }

  async insert(livro) {
    try {
      const result = await this.db.runAsync(
        "INSERT INTO livros (titulo, ano, lido, id_autor, id_categoria) VALUES (?, ?, ?, ?, ?)",
        livro.titulo,
        livro.ano !== "" && livro.ano !== null ? Number(livro.ano) : null,
        livro.lido ? 1 : 0,
        livro.idAutor ?? null,
        livro.idCategoria ?? null,
      );
      return result.lastInsertRowId;
    } catch (error) {
      throw new Error(`Erro ao salvar livro: ${error.message}`);
    }
  }

  async update(livro) {
    try {
      const result = await this.db.runAsync(
        "UPDATE livros SET titulo = ?, ano = ?, lido = ?, id_autor = ?, id_categoria = ? WHERE id = ?",
        livro.titulo,
        livro.ano !== "" && livro.ano !== null ? Number(livro.ano) : null,
        livro.lido ? 1 : 0,
        livro.idAutor ?? null,
        livro.idCategoria ?? null,
        livro.id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao atualizar livro: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const result = await this.db.runAsync(
        "DELETE FROM livros WHERE id = ?",
        id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao excluir livro: ${error.message}`);
    }
  }
}

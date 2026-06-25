import { Categoria } from "../models/Categoria";

export class CategoriaDAO {
  constructor(db) {
    this.db = db;
  }

  async getAll() {
    try {
      const rows = await this.db.getAllAsync(
        "SELECT * FROM categorias ORDER BY nome COLLATE NOCASE ASC",
      );
      return rows.map((row) => new Categoria(row));
    } catch (error) {
      throw new Error(`Erro ao buscar categorias: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const row = await this.db.getFirstAsync(
        "SELECT * FROM categorias WHERE id = ?",
        id,
      );
      return row ? new Categoria(row) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar categoria: ${error.message}`);
    }
  }

  async insert(categoria) {
    try {
      const result = await this.db.runAsync(
        "INSERT INTO categorias (nome, descricao, favorita) VALUES (?, ?, ?)",
        categoria.nome,
        categoria.descricao ?? "",
        categoria.favorita ? 1 : 0,
      );
      return result.lastInsertRowId;
    } catch (error) {
      throw new Error(`Erro ao salvar categoria: ${error.message}`);
    }
  }

  async update(categoria) {
    try {
      const result = await this.db.runAsync(
        "UPDATE categorias SET nome = ?, descricao = ?, favorita = ? WHERE id = ?",
        categoria.nome,
        categoria.descricao ?? "",
        categoria.favorita ? 1 : 0,
        categoria.id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao atualizar categoria: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const result = await this.db.runAsync(
        "DELETE FROM categorias WHERE id = ?",
        id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao excluir categoria: ${error.message}`);
    }
  }
}

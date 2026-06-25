import { Autor } from "../models/Autor";

export class AutorDAO {
  constructor(db) {
    this.db = db;
  }

  async getAll() {
    try {
      const rows = await this.db.getAllAsync(
        "SELECT * FROM autores ORDER BY nome COLLATE NOCASE ASC",
      );
      return rows.map((row) => new Autor(row));
    } catch (error) {
      throw new Error(`Erro ao buscar autores: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const row = await this.db.getFirstAsync(
        "SELECT * FROM autores WHERE id = ?",
        id,
      );
      return row ? new Autor(row) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar autor: ${error.message}`);
    }
  }

  async insert(autor) {
    try {
      const result = await this.db.runAsync(
        "INSERT INTO autores (nome, nacionalidade, ativo) VALUES (?, ?, ?)",
        autor.nome,
        autor.nacionalidade ?? "",
        autor.ativo ? 1 : 0,
      );
      return result.lastInsertRowId;
    } catch (error) {
      throw new Error(`Erro ao salvar autor: ${error.message}`);
    }
  }

  async update(autor) {
    try {
      const result = await this.db.runAsync(
        "UPDATE autores SET nome = ?, nacionalidade = ?, ativo = ? WHERE id = ?",
        autor.nome,
        autor.nacionalidade ?? "",
        autor.ativo ? 1 : 0,
        autor.id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao atualizar autor: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const result = await this.db.runAsync(
        "DELETE FROM autores WHERE id = ?",
        id,
      );
      return result.changes;
    } catch (error) {
      throw new Error(`Erro ao excluir autor: ${error.message}`);
    }
  }
}

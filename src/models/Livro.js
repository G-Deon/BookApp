export class Livro {
  constructor(data = {}) {
    this.id = data.id ?? null;
    this.titulo = data.titulo ?? "";
    this.ano = data.ano ?? null;
    this.lido = Boolean(data.lido ?? false);
    this.idAutor = data.idAutor ?? data.id_autor ?? null;
    this.idCategoria = data.idCategoria ?? data.id_categoria ?? null;
    this.autorNome = data.autorNome ?? "";
    this.categoriaNome = data.categoriaNome ?? "";
  }
}

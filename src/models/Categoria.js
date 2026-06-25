export class Categoria {
  constructor(data = {}) {
    this.id = data.id ?? null;
    this.nome = data.nome ?? "";
    this.descricao = data.descricao ?? "";
    this.favorita = Boolean(data.favorita ?? false);
  }
}

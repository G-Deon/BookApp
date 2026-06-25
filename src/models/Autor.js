export class Autor {
  constructor(data = {}) {
    this.id = data.id ?? null;
    this.nome = data.nome ?? "";
    this.nacionalidade = data.nacionalidade ?? "";
    this.ativo = Boolean(data.ativo ?? true);
  }
}

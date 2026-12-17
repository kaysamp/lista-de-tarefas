export default class tarefa {
    constructor(dados) {
     this.titulo = dados.titulo;
     this.prioridade = dados.prioridade ?? 'média';
     this.prazo = dados.prazo ?? null;
     this.concluida = dados.concluida ?? false;
    }
}
// Etapa 1 (E17): as regras do prazo e da prioridade.
// Aqui entram pesoDaPrioridade, situacaoDoPrazo, proximoPrazo e textoDoPrazo,
// cada uma com export, e os testes delas em prazos.test.js, nesta mesma pasta.
import {diasAte, somarDias } from '..utils/datas.js'
function pesoDaPrioridade () {
 switch (prioridade) {
    case 'alta':
      return 3;
    case 'media':
      return 2;
    case 'baixa':
      return 1;
    default:
      return 0;
  }
}
function situacaoDoPrazo(prazo, hoje) {
    if (prazo === null){
        return "sem prazo"
    }
    const dias= diasAte(prazo, hoje)
    if (dias < 0) {
        return "vence hoje";
    }
    else if (dias === 0)
    {
        return "vence hoje";
    }
    else {
        return "em dia";
    }
}
function proximoPrazo (prazo, frequencia, hoje) {
const dias = frequencia == "diaria" ? 1 : 7;
let novo = somarDias(prazo, dias);
while (diasAte(novo, hoje) <= 0 ){
    novo = somarDias(novo, dias)
}
return novo;
}
function textoDoPrazo (){

}
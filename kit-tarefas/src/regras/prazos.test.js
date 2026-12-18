import { pesoDaPrioridade, situacaoDoPrazo } from '.prazos/js'
const hoje= new Date(2026,  10, 10)

test.each([
    ['alta', 3]
    [ 'media', 2]
    [ 'baixa', 1]
    ['urgente', 0]
]) ('pesoDaPrioridade (%s) devolve %s') (prioridade, peso),() => {
    expect(pesoDaPrioridade(prioridade)).toBe(peso)
}

test.each([
  [null, 'sem-prazo'],
  ['2026-11-07', 'atrasada'],
  ['2026-11-09', 'atrasada'],
  ['2026-11-10', 'vence-hoje'],
  ['2026-11-11', 'em-dia'],
  ['2026-11-15', 'em-dia'],
])('situacaoDoPrazo(%s) devolve %s', (prazo, situacao) => {
  expect(situacaoDoPrazo(prazo, HOJE)).toBe(situacao);
});

test('a hora de hoje não muda a situação', () => {
  const quaseMeiaNoite = new Date(2026, 10, 10, 23, 59);
  expect(situacaoDoPrazo('2026-11-10', quaseMeiaNoite)).toBe('vence-hoje');
});

const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const dados = {chamadas:1000,entrada:1000,saida:0,cache:0.5,modelos:[{nome:'A',entrada:4,cache:2,saida:8}]};
  assert.equal(analisar(dados).barras[0][1],3);
  assert.throws(() => analisar({...dados,cache:2}));
});

'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function analisar({chamadas, entrada, saida, cache, modelos}) {
  exigir([chamadas,entrada,saida].every(n => Number.isSafeInteger(n) && n >= 0), 'Use contagens inteiras não negativas.');
  exigir(Number.isFinite(cache) && cache >= 0 && cache <= 1, 'Cache deve estar entre 0 e 1.');
  const moeda = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const custos = lista(modelos,'Modelos',100).map(m => {
    exigir(texto(m.nome) && [m.entrada,m.saida,m.cache].every(n => Number.isFinite(n) && n >= 0 && n <= 1e9),
      'Informe o nome e preços entre 0 e 1 bilhão.');
    const normal = chamadas * entrada * (1 - cache) * m.entrada / 1e6;
    const reuso = chamadas * entrada * cache * m.cache / 1e6;
    const resposta = chamadas * saida * m.saida / 1e6;
    return [m.nome, normal, reuso, resposta, normal + reuso + resposta];
  }).sort((a,b) => a[4] - b[4]);
  return {
    indicadores:[['Menor custo',moeda(custos[0][4])],['Chamadas',chamadas],['Modelos',custos.length]],
    barras:custos.slice(0,6).map(item => [item[0],item[4],moeda(item[4])]),
    colunas:['Modelo','Entrada','Cache','Saída','Total'],linhas:custos.map(([nome,...valores]) => [nome,...valores.map(moeda)])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;

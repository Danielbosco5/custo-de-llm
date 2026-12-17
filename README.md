# Custo de LLM

Compare o custo mensal de modelos por volume de tokens, respostas e uso de cache.

[**Abrir demonstração**](https://danielbosco5.github.io/custo-de-llm/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Preencha os preços fictícios em reais por milhão de tokens. O cache é uma fração entre zero e um. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Menor custo | R$ 130,32
Chamadas | 30000
Modelos | 3

## Como funciona

A entrada média por chamada é dividida em tokens normais e reaproveitados. Cada parte é multiplicada pela tarifa correspondente e pelo número mensal de chamadas. A saída tem tarifa própria. O arredondamento ocorre apenas na apresentação.

O modelo considera apenas tokens. As tarifas do exemplo são fictícias e podem ser substituídas.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)

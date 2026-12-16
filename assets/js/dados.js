/* Números do site, cada um com a fonte. Rodada da turma: banco do CTA em 16/12/2026, evento "SBSeg 2027 LEAS"
   (consultas só de leitura). Problema de 2026: Atividades 4 e 6 da disciplina. Prova de conceito: testes em produção
   de 09/11 e 16/11/2026. */
window.DADOS = {
  rodada: {
    data: '16/12/2026',
    alunos: 23,
    artefatos: 11,
    execucoes: 20,          // execuções da IA em VM (19 concluídas e 1 na fila: pede 40 GB de RAM)
    concluidas: 19,
    pareceres: 17,
    revisoresComParecer: 9,
    versoesNovas: 9,        // artefatos com mais de uma versão (release) durante a rodada
    leituras: 13,           // leituras prévias (estágio 0) concluídas
    reivindicacoes: { ok: 48, parcial: 12, julgar: 4, fora: 1 },   // 65 conferidas pela IA nas execuções
    desvios: { D1: 35, D2: 4, D3: 2 },                              // correção trivial, contorno, insumo externo
    declararamIA: [16, 17],  // pareceres que declararam ter usado IA, de 17
    emails: 131,
  },
  /* última execução da IA contra o parecer enviado, no mesmo artefato; e revisor contra revisor no mesmo artefato */
  concordancia: [
    { selo: 'D', nome: 'Disponível', ia: [14, 14], rev: [13, 13] },
    { selo: 'F', nome: 'Funcional', ia: [12, 14], rev: [9, 13] },
    { selo: 'S', nome: 'Sustentável', ia: [14, 14], rev: [10, 10] },
    { selo: 'R', nome: 'Reprodutível', ia: [9, 12], rev: [9, 13], nota: 'sem contar 2 em que a IA deu indefinido' },
  ],
  /* minutos e custo (dólares, preço equivalente da API) de cada execução concluída */
  execucoes: [
    [3.3, 0.57], [3.8, 0.71], [37.2, 1.31], [75.0, 1.17], [20.7, 1.29], [21.8, 1.03], [5.8, 0.46], [2.8, 0.47],
    [25.8, 1.30], [55.8, 3.02], [112.6, 2.33], [15.3, 1.01], [11.8, 0.66], [38.0, 1.89], [13.5, 1.13], [15.8, 1.31],
    [16.0, 0.97], [6.1, 0.48], [2.0, 0.43],
  ],
  medianaExec: { min: 15.8, usd: 1.03 },
  medianaLeitura: { min: 2.5, usd: 0.85 },
  custoTotal: { leituras: 13.11, execucoes: 21.55, total: 34.66 },
  /* por dia, no horário de Brasília: [dia, submissões, pareceres] */
  dias: [
    ['30/11', 1, 0], ['01/12', 1, 0], ['02/12', 2, 0], ['03/12', 0, 0], ['04/12', 0, 0], ['05/12', 0, 0], ['06/12', 1, 0],
    ['07/12', 0, 0], ['08/12', 0, 0], ['09/12', 0, 2], ['10/12', 0, 0], ['11/12', 1, 0], ['12/12', 3, 3], ['13/12', 0, 5],
    ['14/12', 2, 1], ['15/12', 0, 3], ['16/12', 0, 3],
  ],
  levantamento: { eventos: 7, trabalhos: 233, comSelo: 223, comLink: 199, respondem: 185, perdidos: 14, data: '21/09/2026' },
  poc: [
    { nome: 'Delta-XMSS', origem: 'SBSeg 2026', min: 7, texto: 'as três reivindicações conferiram; a assinatura levou cerca de 6,9 bilhões de ciclos com a compilação documentada, contra 5,7 milhões no artigo' },
    { nome: 'Foremost-NG', origem: 'SBSeg 2025', min: 4, texto: 'recuperou JPG, PNG, ZIP e PDF de uma imagem de disco montada pela IA, que sugeriu negar selos porque o README não segue o modelo exigido' },
    { nome: 'MiniNet-GUI', origem: 'SBRC 2025', min: 24, texto: 'a instalação manual falha no Ubuntu 24.04; com quatro contornos registrados, o teste mínimo e as duas reivindicações foram observados' },
  ],
};

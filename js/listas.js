/* Listas de perguntas: a geral (js/dados.js) e a da revista do trimestre
   (js/dados-revista.js). Este arquivo escolhe qual delas vira window.QUIZ antes de o
   resto do jogo carregar. A escolha fica no navegador (tela inicial do jogo); o
   gabarito também aceita ?lista=geral ou ?lista=revista no endereço.

   Cada lista tem o seu jogo salvo e as suas perguntas criadas/desligadas: trocar de
   lista não apaga nada da outra. */
(function () {
  'use strict';

  const CHAVE = 'quiz-ebd-lista';
  const LISTAS = [
    { id: 'geral', nome: 'Perguntas gerais', curto: 'Gerais', dados: window.QUIZ },
    { id: 'revista', nome: `Revista: ${window.QUIZ_REVISTA.tema}`, curto: 'Revista do trimestre', dados: window.QUIZ_REVISTA }
  ];

  let pedido = null;
  try { pedido = new URLSearchParams(location.search).get('lista') || localStorage.getItem(CHAVE); } catch (e) { /* sem armazenamento */ }
  const atual = LISTAS.find(l => l.id === pedido) || LISTAS[0];
  window.QUIZ = atual.dados;

  window.Listas = {
    LISTA: LISTAS,
    atual: atual.id,
    info: atual,
    /* acrescentado às chaves do navegador: a lista geral continua com as chaves de antes */
    sufixo: atual.id === 'geral' ? '' : '-' + atual.id,
    trocar(id) {
      try { localStorage.setItem(CHAVE, id); } catch (e) { /* ignora */ }
      location.href = location.pathname;
    }
  };
})();

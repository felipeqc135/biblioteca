// EventBus simples no padrão Observer: quem publica um evento não precisa
// saber quem está ouvindo, e quem ouve não precisa saber quem publicou.
// O Painel de Atividade assina ("subscribe") os eventos e o useEffect dele
// cancela a inscrição no cleanup, para não acumular ouvintes.
const ouvintes = new Map();

export function subscribe(evento, funcao) {
  if (!ouvintes.has(evento)) ouvintes.set(evento, new Set());
  ouvintes.get(evento).add(funcao);
  // Devolve a função de cancelamento, usada no cleanup do useEffect.
  return () => {
    ouvintes.get(evento)?.delete(funcao);
  };
}

export function emit(evento, dados) {
  ouvintes.get(evento)?.forEach((funcao) => funcao(dados));
}

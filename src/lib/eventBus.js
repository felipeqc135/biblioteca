// Event bus (padrão Observer) — RF8
// Guarda, para cada nome de evento, a lista de funções interessadas.
const listeners = {};

/**
 * Inscreve uma função para receber um evento.
 * @param {string} eventName nome do evento
 * @param {(payload: any) => void} callback função chamada a cada emit
 * @returns {() => void} função que cancela a inscrição (unsubscribe)
 */
export function subscribe(eventName, callback) {
  listeners[eventName] = [...(listeners[eventName] ?? []), callback];
  return () => {
    listeners[eventName] = (listeners[eventName] ?? []).filter((fn) => fn !== callback);
  };
}

/**
 * Publica um evento para todos os inscritos.
 * @param {string} eventName nome do evento
 * @param {any} payload dados enviados aos inscritos
 */
export function emit(eventName, payload) {
  (listeners[eventName] ?? []).forEach((fn) => fn(payload));
}

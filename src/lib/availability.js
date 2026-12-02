/**
 * Simula uma requisição de disponibilidade (RF7).
 * Devolve uma Promise que resolve depois de 1 segundo (setTimeout = macrotask).
 * @param {{available: boolean}} book livro consultado
 * @returns {Promise<boolean>}
 */
export function checkAvailability(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 1000);
  });
}

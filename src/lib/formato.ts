/** Formato de dinero del pais: dolar estadounidense con coma decimal. */

const money = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function formatearPrecio(valor: number): string {
  return money.format(valor).replace(/\s/g, " ");
}

/** Precio sin decimales cuando es redondo: $276 en vez de $276,00. */
export function precioCorto(valor: number): string {
  return Number.isInteger(valor) ? `$${valor}` : formatearPrecio(valor);
}

/** Costo por toma: siempre con dos decimales, es un dato fino. */
export function precioUnitario(valor: number): string {
  return `$${valor.toFixed(2).replace(".", ",")}`;
}

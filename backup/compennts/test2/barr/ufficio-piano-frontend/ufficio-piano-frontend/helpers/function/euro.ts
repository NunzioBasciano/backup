export function euro(value: number) {
  var euro = new Intl.NumberFormat('pt-br', {
    style: 'currency',
    currency: 'EUR',
  })
    .format(value)
    .replace(/^(\D+)/, '$1 ')
    .replace(/\s+/, ' ');

  return euro;
}

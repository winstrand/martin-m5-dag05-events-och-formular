// Dag 5: Filtrering av menyn.
import type { Ratt, Filter } from './typer'

// filter är "alla", "vegetarisk" eller en kategori ("bakverk", "dryck", "lunch").
//   "alla"        -> hela menyn
//   "vegetarisk"  -> bara vegetariska rätter
//   annat         -> rätter vars kategori är lika med filter
// Okänt filter ger en tom lista.
export function filtreraMeny(meny: Ratt[], filter: Filter): Ratt[] {
  // TODO

  let filtreadMeny: Ratt[]

  switch (filter) {
    case 'bakverk':
      filtreadMeny = meny.filter((ratt) => ratt.kategori === 'bakverk')
      break
    case 'dryck':
      filtreadMeny = meny.filter((ratt) => ratt.kategori === 'dryck')
      break
    case 'lunch':
      filtreadMeny = meny.filter((ratt) => ratt.kategori === 'lunch')
      break
    case 'vegetarisk':
      filtreadMeny = meny.filter((ratt) => ratt.vegetarisk)
      break
    case 'alla':
      filtreadMeny = meny.filter((ratt) => ratt.pris >= 0)
      break
    default:
      filtreadMeny = []

      break
  }

  return filtreadMeny
}

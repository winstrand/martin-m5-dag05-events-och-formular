// Dag 5 (fördjupning): Beställningen som data. En order är en array: [{ id: 1, antal: 2 }, ...]
import type { OrderRad } from './typer'
// Alla funktioner ska returnera NYA arrayer och aldrig ändra order de får in.

// Lägg till en rätt. Finns id redan i ordern: öka antal med 1. Annars lägg till { id, antal: 1 }.
export function laggTillIOrder(order: OrderRad[], id: number): OrderRad[] {
  // TODO
  //console.log('Lätt till i Order:', order, id)
  const newOrder: OrderRad[] = order.reduce((summa, ratt) => {
    summa[ratt.id] = (summa[ratt.id] || 0) + 1
    //summa[ratt.id] = (summa["id":ratt.id] || 0) + 1
    return summa
  }, {})
  return newOrder
}

// En tom order.
export function rensaOrder(): OrderRad[] {
  // TODO
  //console.log('Rensa order: ')
  const emptyOrder: OrderRad[] = []
  return emptyOrder
}

// Totala antalet varor i ordern (summan av alla antal).
export function antalIOrder(order: OrderRad[]): number {
  // TODO
  //console.log('Antal i Order:', order)
  let count: number = 0
  for (const orderRad of order) {
    count += orderRad.antal
  }
  return count
}

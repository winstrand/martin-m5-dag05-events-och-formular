// Dag 5: Funktioner som kopplar händelser (events). Gör testerna gröna på tests.html.
import type { Filter } from './typer'
// Båda använder EVENT DELEGATION: EN lyssnare på parent, inte en per knapp.

// 1. grupp är elementet som innehåller filterknapparna: <button data-filter="bakverk" aria-pressed="false">
//    Vid klick på en knapp (eller något inuti den):
//      - sätt aria-pressed="true" på knappen som klickades och "false" på alla andra knappar i gruppen
//      - anropa vidVal(knappens data-filter)
//    Klick på något annat i gruppen ska inte göra något.
//    Tips: handelse.target.closest('button[data-filter]')
export function kopplaFilter(
  grupp: HTMLElement,
  vidVal: (filter: Filter) => void
): void {
  // TODO
  grupp.addEventListener('click', (action) => {
    const knapp = action.target.closest('button')
    // Detta gör att man väljer det närmaste elementet av typen 'button',
    // och närmast menas med det elemetet man klikat på eller dess föräldrar.
    // Och det som först uppfyller kraven väljs.
    if (!knapp) return

    for (const element of grupp.querySelectorAll('button')) {
      if (element.dataset.filter === knapp.dataset.filter) {
        element.ariaPressed = 'true'
      } else {
        element.ariaPressed = 'false'
      }
    }

    const buttonSelection: Filter = knapp.dataset.filter
    if (
      buttonSelection === 'alla' ||
      buttonSelection === 'vegetarisk' ||
      buttonSelection === 'bakverk' ||
      buttonSelection === 'dryck' ||
      buttonSelection === 'lunch'
    )
      vidVal(buttonSelection)
  })
}

// 2. container innehåller kort med knappar: <button class="lagg-i-order" data-id="3">
//    Vid klick på en sådan knapp: anropa vidLaggTill(id) där id är ett TAL (dataset ger text!).
//    Klick på något annat ska inte göra något.
export function kopplaLaggTill(
  container: HTMLElement,
  vidLaggTill: (id: number) => void
): void {
  // TODO

  //console.log('Cont: ', container)

  const knapp = container.querySelector('button.lagg-i-order')
  if (knapp) {
    //console.log('Knapp', knapp)
    // container.addEventListener('click', (action) => { if (!knapp) return console.log('Knapp', knapp)})
  }
  const card = container.querySelector('article')
  if (Number(card.dataset.id)) {
    //console.log('Data ID', card.dataset.id)
    vidLaggTill(Number(card.dataset.id))
  }
  /**/
}

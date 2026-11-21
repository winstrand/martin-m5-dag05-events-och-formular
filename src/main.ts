// Dag 5: Events. hamta("#id") (från dom.ts) ger elementet eller kastar ett fel, så du slipper null-kontroller.
// Dag 5: Events. Menyn filtreras när man klickar, och bokningsformuläret valideras (kontakt.js).
import { meny } from './data'
import { visaMeny, uppdateraRubrik, markeraDagensRatt, visaOrder } from './ui'
import { billigast } from './meny'
import { filtreraMeny } from './filter'
import { kopplaFilter, kopplaLaggTill } from './events'
import { laggTillIOrder, rensaOrder } from './order'
import { hamta } from './dom'
import type { Filter, OrderRad } from './typer'

const lista = hamta('#meny-lista')
const rubrik = hamta('#meny-rubrik')
const filterGrupp = hamta('#filter')

// DEL 1: din första händelse -------------------------------------------
// 1. Hämta knappen .knapp i #hero. Lägg till en lyssnare för "click" som skriver ut
//    handelse.type och handelse.target i Console.
// 2. Lägg till handelse.preventDefault() i lyssnaren. Vad händer med länken?
//    Ta bort preventDefault igen när du provat.
// TODO
const knappHero = hamta('#hero .knapp')

knappHero.addEventListener('click', (action) => {
  console.log('CLICK')
  console.log(action.type, action.target)
  //action.preventDefault()
})

// DEL 2: filtret ----------------------------------------------------------
// 3. Skriv funktionen uppdateraMeny(filter: Filter): void: hämta rätter med filtreraMeny, visa dem med visaMeny,
//    uppdatera rubriken och markera den billigaste lunchen som dagens rätt (om det finns någon lunch).
// 4. Anropa uppdateraMeny("alla") direkt, och koppla filterknapparna med kopplaFilter.
// TODO
function uppdateraMeny(filter: Filter): void {
  const menuTitle = document.querySelector('#meny-rubrik')
  const menuContainer = document.querySelector('#meny-lista')
  const menuButtonsContainer = document.querySelector('#filter')

  const myMenu = filtreraMeny(meny, filter)
  //const menuLunch = filtreraMeny(myMenu, 'lunch')
  const menuCheepest = billigast(filtreraMeny(myMenu, 'lunch'))

  visaMeny(menuContainer, myMenu)
  uppdateraRubrik(menuTitle, myMenu.length)

  if (menuCheepest) {
    console.log('Dagens billigaste lunch: ', menuCheepest.id)
    markeraDagensRatt(menuContainer, menuCheepest.id)
  }

  kopplaFilter(menuButtonsContainer, (filter) => {
    uppdateraMeny(filter)
  })
}
console.log('HUSTON: !!!')
uppdateraMeny('alla')

// DEL 3 (fördjupning): beställningen ---------------------------------------
// 5. let order: OrderRad[] = []; Koppla kopplaLaggTill(lista, ...) så att klick lägger till i order och visar den
//    med visaOrder. Koppla knappen #rensa-order till rensaOrder.
const orderRef = {
  lista: hamta('#order-lista'),
  summa: hamta('#order-summa'),
  tom: hamta('#order-tom')
}
// TODO

// Dag 5: Bokningsformuläret. Kopplas på kontakt.html.
import {
  valideraNamn,
  valideraEpost,
  valideraTelefon,
  valideraDatum,
  valideraAntal,
  valideraFormular,
  dagensDatum
} from './validering'

import { hamta } from './dom'

type Falt = HTMLInputElement | HTMLSelectElement

const form = hamta<HTMLFormElement>('#bokningsform')
const bekraftelse = hamta('#bekraftelse')

// elements.namedItem ger Element | RadioNodeList | null. Vi kollar att det är ett fält vi känner igen.
function hittaFalt(namn: string): Falt {
  const falt = form.elements.namedItem(namn)
  if (falt instanceof HTMLInputElement || falt instanceof HTMLSelectElement) {
    return falt
  }
  throw new Error(`Fältet ${namn} saknas i formuläret`)
}

// Vilken regel hör till vilket fält? Nyckeln är fältets name-attribut.
const regler: Record<string, (text: string) => string> = {
  namn: valideraNamn,
  epost: valideraEpost,
  telefon: valideraTelefon,
  datum: (text: string) => valideraDatum(text, dagensDatum()),
  antal: valideraAntal
}

// 1. visaFel(falt, meddelande): visa ett felmeddelande under fältet.
//    - Finns det inget <p class="falt-fel" id="NAMN-fel"> efter fältet? Skapa det (insertAdjacentElement("afterend", p)).
//    - p.textContent = meddelande
//    - Är meddelandet tomt: ta bort aria-invalid och aria-describedby från fältet.
//      Annars: falt.setAttribute("aria-invalid", "true") och aria-describedby = p:ts id.
/**
 * Visar felmedelanden för inmatningsfätl där det finns
 * @param falt
 * @param meddelande
 */
function visaFel(falt: Falt, meddelande: string): void {
  // TODO
  console.log('Start visaFel:', falt, meddelande)
  let fldInput

  if (typeof falt === 'string') fldInput = document.querySelector(`#${falt}`)
  else fldInput = document.querySelector(`#${falt.id}`)
  //const fldInput = hittaFalt(falt.id)

  if (!document.querySelector(`#${fldInput.id}-fel`)) {
    console.log(`${falt.id}: Det finns inte någon <p>`)

    const errElement = document.createElement('p')
    errElement.className = 'falt-fel'
    errElement.id = `${fldInput?.id}-fel`

    fldInput?.insertAdjacentElement('afterend', errElement)
  }
  const fldError = document.querySelector(`#${fldInput.id}-fel`)

  console.log('InputData fält:', fldInput)
  console.log('ErrorData fält:', fldError)

  if (meddelande.length !== 0) {
    fldError.textContent = meddelande
    fldError?.setAttribute('aria-invalid', 'true')
    fldError?.setAttribute('aria-describedby', fldInput?.id)
  } else {
    fldError.textContent = ''
    fldError?.removeAttribute('aria-invalid')
    fldError?.removeAttribute('aria-describedby')
  }
}

// 2. Koppla varje fält i regler: validera när användaren LÄMNAR fältet ("blur"),
//    och validera på nytt vid "input" men bara om fältet redan är markerat som fel (aria-invalid="true").
// TODO

for (const falt of form.querySelectorAll('input, textarea, select')) {
  //console.log('Fält: ', falt)
  switch (falt.id) {
    case 'namn':
      falt.addEventListener('blur', () =>
        visaFel(falt, valideraNamn(falt.value))
      )
      break
    case 'epost':
      falt.addEventListener('blur', () =>
        visaFel(falt, valideraEpost(falt.value))
      )
      break
    case 'telefon':
      falt.addEventListener('blur', () =>
        visaFel(falt, valideraTelefon(falt.value))
      )
      break
    case 'datum':
      falt.addEventListener('blur', () =>
        visaFel(falt, valideraDatum(falt.value, dagensDatum()))
      )
      break
    case 'antal':
      falt.addEventListener('blur', () =>
        visaFel(falt, valideraAntal(falt.value))
      )
      break
    default:
  }
}

/* for (const key in regler) {
  if (!Object.hasOwn(regler, key)) continue

  const element = regler[key]
  console.log('Loop: ', key, element)

  const fldInput = document.querySelector(`#${key}`)

  console.log('Inmatningsfältet: ', fldInput)
  console.log('Inmatningsfältet värde: ', fldInput?.value)

  fldInput?.addEventListener('blur', (e) => {
    const frmErrors = element(fldInput.value)
    visaFel(fldInput, frmErrors)
  })

  //const regler: Record<string, (text: string) => string> = {
  //  namn: valideraNamn,
  //  epost: valideraEpost,
  //  telefon: valideraTelefon,
  //  datum: (text: string) => valideraDatum(text, dagensDatum()),
  //  antal: valideraAntal
  //}
}
 */
//form.addEventListener('blur', (e) => {})

// 3. Vid "submit": preventDefault(). Validera hela formuläret med valideraFormular.
//    - Finns fel: visa dem alla med visaFel, flytta fokus till första felaktiga fältet.
//    - Annars: skriv "Tack! Vi bekräftar din bokning inom ett dygn." i #bekraftelse och töm formuläret (form.reset()).
//    Tips: new FormData(form) ger fält av typen string | File. valideraFormular vill ha Record<string, string>,
//    så loopa och ta bara värden där typeof varde === "string".
//    Använd hittaFalt(namn) för att hämta ett fält med rätt typ.
// TODO

/*
const knapp = document.querySelector('#bokningsform .knapp')
knapp?.addEventListener('click', (handelse) => {
  handelse.preventDefault()
  console.log('Skicka bokning')
})
 */

form.addEventListener('submit', (handelse) => {
  handelse.preventDefault()
  const varden = Object.fromEntries(new FormData(form))
  console.log('FORM EventListner', varden)
  const frmErrors = valideraFormular(varden, dagensDatum())
  console.log('frmE values: ', frmErrors)
  for (const key in frmErrors) {
    if (!Object.hasOwn(frmErrors, key)) continue

    const element = frmErrors[key]
    console.log(`${key} : `, element)
    visaFel(key, element)
  }
})
/*
form.addEventListener('submit', (handelse) => {
  handelse.preventDefault()
  const varden = Object.fromEntries(new FormData(form))
  //console.log('FORM EventListner', varden)

  const frmErrors = valideraFormular(varden, dagensDatum())
  //console.log('frmE values: ', frmErrors)
  for (const key in frmErrors) {
    if (!Object.hasOwn(frmErrors, key)) continue

    const element = frmErrors[key]
    //console.log(`${key} : `, element)
    const falt = hittaFalt(key)

    visaFel(falt, element)
  }
})
*/

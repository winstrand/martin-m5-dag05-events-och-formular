// Dag 5: Validering av bokningsformuläret. Rena funktioner, lätta att testa.
// Varje valideraX-funktion tar ett värde (text) och returnerar ett felmeddelande som text,
// eller en tom text "" om värdet är giltigt. Meddelandena står i tests.js.

/**
 * Namn: obligatoriskt, minst 2 tecken efter trim().
 * @param text
 * @returns
 */
export function valideraNamn(text: string): string {
  // TODO
  let errorText: string = ''
  const namn = text.trim()

  if (namn.length === 0) {
    errorText = 'Fyll i ditt namn.' //'Du behöver ange ditt namn (Förnamn och Efternamn)'
  } else if (namn.length < 2) {
    errorText = 'Namnet måste vara minst 2 tecken.'
  }
  return errorText
}

/**
 * E-post: obligatorisk, måste innehålla @, och ha formen text@text.text.
 * @param text
 * @returns
 */
export function valideraEpost(text: string): string {
  // TODO
  let errorText: string = ''
  const eMailFilter = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const eMailFilterAt = /@/
  const eMail = text.trim()
  if (eMail === '') {
    errorText = 'Fyll i din e-postadress.'
  } else if (!eMailFilterAt.test(eMail)) {
    errorText = 'E-postadressen måste innehålla @.'
  } else if (!eMailFilter.test(eMail)) {
    errorText = 'Ange en giltig e-postadress, till exempel namn@exempel.se.' //"Du har anget en felaktig epost adress.\nEpost adressen skall ha formatet text@text.text"
  }
  return errorText
}

/**
 * Telefon: VALFRI (tom text är giltigt). Annars bara siffror, mellanslag, + och -, och minst 7 siffror.
 * @param text
 * @returns
 */
export function valideraTelefon(text: string): string {
  // TODO
  let errorText: string = ''
  const phoneFilter = /[\d+ -]*/
  const phoneNumber = text.trim()
  /*   if (
    phoneNumber.length == 0 ||
    (phoneNumber.length >= 7 && phoneFilter.test(phoneNumber))
  ) {
    errorText = ''
	}
 */
  //console.log('validateTelefon: ', text)

  if (
    phoneFilter.exec(phoneNumber)[0] !== phoneNumber &&
    phoneNumber.length > 0
  ) {
    errorText =
      'Telefonnumret får bara innehålla siffror, mellanslag, plus och bindestreck.'
  } else if (phoneNumber.length < 7 && phoneNumber.length > 0) {
    errorText = 'Telefonnumret är för kort.'
  }
  return errorText
}

/**
 * Datum: obligatoriskt. text och idag är datum som "2026-10-19". Inte före idag.
 * @param text
 * @param idag
 * @returns
 */
export function valideraDatum(text: string, idag: string): string {
  // TODO
  let errorText: string = ''
  const myDate: string = text.trim()

  if (myDate.length === 0) {
    errorText = 'Välj ett datum.'
  } else if (myDate < idag) {
    errorText = 'Datumet kan inte vara i det förflutna.'
    //'Du måste ange ett datum som är strörre än dagens'
  }

  return errorText
}

/**
 * Antal personer: obligatoriskt (en tom text betyder att inget valts).
 * @param text
 * @returns
 */
export function valideraAntal(text: string): string {
  // TODO
  let errorText: string = ''
  if (text.trim() === '') {
    errorText = 'Välj antal personer.'
  }

  return errorText
}

/**
 * Dagens datum som "2026-10-19" (färdig, du behöver inte ändra den).
 * @returns
 */
export function dagensDatum(): string {
  return new Date().toLocaleDateString('sv-SE')
}

/**
 * Validera ett helt formulär. varden = { namn, epost, telefon, datum, antal } (texter).
 * Returnera ett objekt med BARA de fält som har fel: { namn: "Fyll i ditt namn." }
 * Giltigt formulär ger ett tomt objekt {}.
 *
 * @param varden
 * @param idag
 * @returns
 */
export function valideraFormular(
  varden: Record<string, string>,
  idag: string
): Record<string, string> {
  // TODO
  let errorText: string = ''
  let frmObject = {}

  const namn: string = valideraNamn(varden.namn)
  const epost: string = valideraEpost(varden.epost)
  const telefon: string = valideraTelefon(varden.telefon)
  const antal: string = valideraAntal(varden.antal)
  const datum: string = valideraDatum(varden.datum, idag)

  //console.log('Värden att validera: ', varden, idag)

  /*   console.log('namn: ', varden.namn)
  console.log('ep: ', varden.epost)
  console.log('tfn: ', varden.telefon)
  console.log('datum: ', varden.datum)
  console.log('antal: ', varden.antal)
 */
  if (namn.length > 0) frmObject.namn = namn
  if (epost.length > 0) frmObject.epost = epost
  if (telefon.length > 0) frmObject.telefon = telefon
  if (antal.length > 0) frmObject.antal = antal
  if (datum.length > 0) frmObject.datum = datum

  //console.log('Retur objekt: ', frmObject)
  return frmObject
}

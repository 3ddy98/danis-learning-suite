import { L, type LText } from '../../../types'

/** One Phrase Builder situation (docs/BUILD-PLAN.md section 6): the sentence in phrases, each with the symbol it
 *  becomes in `build`; phrases without `sym` only link the others. `unknown` is what x stands for. */
export interface PhraseScene { say: LText; parts: { text: LText; sym?: string }[]; unknown: LText; build: string }

/** Lesson 0.1's five situations, played when the config has no `scenes` (its config is rewritten in wave 3). */
export const DEFAULT_SCENES: PhraseScene[] = [
  {
    say: L('Splitting a bill', 'Dividir una cuenta'), build: '4x = 86', unknown: L('what each friend pays', 'lo que paga cada amigo'),
    parts: [{ text: L('Four friends', 'Cuatro amigos'), sym: '4' }, { text: L('each pay the same share,', 'pagan la misma parte cada uno,'), sym: 'x' },
      { text: L('and together that makes', 'y entre todos eso hace') }, { text: L('the $86 bill.', 'la cuenta de $86.'), sym: '86' }],
  },
  {
    say: L('Comparing prices', 'Comparar precios'), build: '10x = 14', unknown: L('the price of one item', 'el precio de un artículo'),
    parts: [{ text: L('A pack of 10 items,', 'Un paquete de 10 artículos,'), sym: '10' }, { text: L('each at the same price,', 'cada uno al mismo precio,'), sym: 'x' },
      { text: L('costs', 'cuesta') }, { text: L('$14.', '$14.'), sym: '14' }],
  },
  {
    say: L('Scaling a recipe', 'Escalar una receta'), build: 'x = 300 × 6/4', unknown: L('the grams of flour for 6 people', 'los gramos de harina para 6 personas'),
    parts: [{ text: L('The flour for 6 people', 'La harina para 6 personas'), sym: 'x' }, { text: L('is', 'es') },
      { text: L('the 300 g for 4 people', 'los 300 g para 4 personas'), sym: '300' }, { text: L('scaled by 6 for every 4.', 'escalados por 6 de cada 4.'), sym: '× 6/4' }],
  },
  {
    say: L('Planning a drive', 'Planear un viaje'), build: '60x = 180', unknown: L('the hours the drive takes', 'las horas que dura el viaje'),
    parts: [{ text: L('Driving 60 km each hour', 'Recorrer 60 km cada hora'), sym: '60' }, { text: L('for the hours on the road', 'durante las horas de camino'), sym: 'x' },
      { text: L('covers', 'cubre') }, { text: L('the 180 km trip.', 'el viaje de 180 km.'), sym: '180' }],
  },
  {
    say: L('Saving up', 'Ahorrar'), build: '15x = 300', unknown: L('the hours you need to work', 'las horas que necesitas trabajar'),
    parts: [{ text: L('Earning $15 an hour', 'Ganando $15 por hora'), sym: '15' }, { text: L('for the hours you work', 'durante las horas que trabajes'), sym: 'x' },
      { text: L('should add up to', 'debes juntar') }, { text: L('$300 saved.', '$300 de ahorro.'), sym: '300' }],
  },
]

// The ids of the arts: a leaf file with no imports, so any file can name an art without an
// import loop through the registry's types.

/** The chart arts. The one name for an art everywhere in the app. */
export type ArtId = 'bazi' | 'thai' | 'western' | 'ninestar' | 'saju' | 'numerology' | 'flyingstars' | 'ziwei' | 'vedic' | 'sukuyo' | 'mahabote' | 'tibetan' | 'javabali'

/** The cultures the arts come from (the groups on the Readings page). Those after the first six came later. */
export type CultureId = 'chinese' | 'japanese' | 'korean' | 'thai' | 'indian' | 'western' | 'burmese' | 'tibetan' | 'javabali'

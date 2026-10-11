// Aides pour les images responsives (variantes générées dans public/assets/img)
export const set = (name, widths) => widths.map((w) => `/assets/img/${name}-${w}.webp ${w}w`).join(', ')
export const PHOTO_WIDTHS = [640, 960, 1600]
export const CUTOUT_WIDTHS = [560, 900]

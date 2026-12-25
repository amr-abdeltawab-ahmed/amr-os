import dusk from '../assets/wallpapers/dusk.png'
import khamsin from '../assets/wallpapers/khamsin.png'
import newsprint from '../assets/wallpapers/newsprint.png'
import night from '../assets/wallpapers/night.png'

export const wallpapers = {
  dusk: { name: 'Nile dusk', src: dusk, dark: false },
  khamsin: { name: 'Khamsin', src: khamsin, dark: false },
  newsprint: { name: 'Newsprint', src: newsprint, dark: false },
  night: { name: 'Cairo night', src: night, dark: true },
}
export type WallpaperId = keyof typeof wallpapers

export const accents = {
  plum: { name: 'Plum', color: '#4F3A72' },
  nile: { name: 'Nile', color: '#23596A' },
  brick: { name: 'Brick', color: '#8E3B2A' },
  ink: { name: 'Ink', color: '#3A3340' },
}
export type AccentId = keyof typeof accents

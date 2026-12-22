// The picture on each section's tile on the home page: the Holy Moo cow, holding something
// that belongs to that section. Every section has its own pose, and no two are alike
// (Po, 22 December 2026); pictures.test.tsx checks it.
import { Cow, CowFace, type CowPose } from '../../mascot/Cow.tsx'

const POSES: Record<string, CowPose> = {
  charts: 'stars',
  charms: 'bracelet',
  pray: 'wai',
  dreams: 'dream',
  festivals: 'lantern',
  signs: 'lizard',
  names: 'number',
  house: 'house',
  compass: 'compass',
  birth: 'lotus',
  chants: 'book',
}

export function SectionPicture({ id }: { id: string }) {
  const pose = POSES[id]
  return <span className="moo-tile-picture">{pose ? <Cow pose={pose} size={88} /> : <CowFace />}</span>
}

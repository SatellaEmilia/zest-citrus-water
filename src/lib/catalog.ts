export function siteHref(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}

const imagesPath = siteHref('/images');

export const heroImage = `${imagesPath}/zest-electric-lime.webp`;
export const lineupImage = `${imagesPath}/zest-lineup.webp`;

export type Flavor = {
  slug: string;
  name: string;
  color: string;
  background: string;
  image: string;
  description: string;
  notes: readonly string[];
};

export const flavors: readonly Flavor[] = [
  {
    slug: 'electric-lime',
    name: 'Electric Lime',
    color: '#cbff24',
    background: '#063616',
    image: `${imagesPath}/flavor-electric-lime.webp`,
    description: 'Bright lime with a sharp citrus snap and a clean, ice-cold finish.',
    notes: ['Bright lime', 'Sharp citrus', 'Clean finish'],
  },
  {
    slug: 'orange-rush',
    name: 'Orange Rush',
    color: '#ff8a25',
    background: '#531504',
    image: `${imagesPath}/flavor-orange-rush.webp`,
    description: 'Juicy orange up front with a zippy citrus finish.',
    notes: ['Juicy orange', 'Zippy finish'],
  },
  {
    slug: 'blue-razz',
    name: 'Blue Razz',
    color: '#18d9fb',
    background: '#032741',
    image: `${imagesPath}/flavor-blue-razz.webp`,
    description: 'Tart blue raspberry with a bright twist of lemon.',
    notes: ['Tart raspberry', 'Lemon twist'],
  },
];

export function flavorHref(slug: string) {
  return siteHref(`/flavors/${slug}/`);
}

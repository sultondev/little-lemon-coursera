/**
 * Free photos from Unsplash (https://unsplash.com/license), served from
 * Unsplash's image CDN. Swap for the course image pack when it's added.
 */
export type PhotoSource = {
  /** images.unsplash.com base URL, without query string. */
  src: string
  alt: string
  author: string
  /** Photo page on unsplash.com, for credit. */
  page: string
}

const unsplash = (id: string, slug: string, alt: string, author: string): PhotoSource => ({
  src: `https://images.unsplash.com/${id}`,
  alt,
  author,
  page: `https://unsplash.com/photos/${slug}`,
})

export const photos = {
  heroChef: unsplash(
    'photo-1572715376701-98568319fd0b',
    'man-standing-front-of-plate-with-vegetable--eKZLpj7U0E',
    'Chef finishing a plated dish with fresh greens',
    'Jason Leung',
  ),
  greekSalad: unsplash(
    'photo-1592417817098-8fd3d9eb14a5',
    'sliced-tomato-and-green-leaf-vegetable-on-white-ceramic-plate-vIm26fn_QKg',
    'Greek salad with tomatoes, cucumber, olives and feta',
    'Luisa Brimble',
  ),
  bruschetta: unsplash(
    'photo-1786918517795-c3abeee741c2',
    'bruschetta-with-tomatoes-and-cream-cheese-QEWs1vPVpdw',
    'Toasted bread topped with diced tomatoes and fresh basil',
    'Culinarissimo',
  ),
  lemonDessert: unsplash(
    'photo-1630151319554-d4cb86042076',
    'sliced-cheese-on-bread-with-sliced-lemon-aX9Sh6d-th8',
    'Slices of lemon tart with fresh lemon',
    'Konstantinas Ladauskas',
  ),
  kitchen: unsplash(
    'photo-1588416820614-f8d6ac6cea56',
    'stainless-steel-cooking-pots-on-stove-0EkWTSFXwCc',
    'Pots simmering on the stove in the Little Lemon kitchen',
    'Francisco Suarez',
  ),
  diningEvening: unsplash(
    'photo-1726873800099-53f5496281e0',
    'a-row-of-tables-sitting-outside-of-a-restaurant-at-night-nMwm6JeNxTI',
    'Tables lit by warm lamps in the evening',
    'Jahanzeb Ahsan',
  ),
  patio: unsplash(
    'photo-1755632540801-8eaf8eb22e1d',
    'set-dining-tables-at-an-outdoor-restaurant-FxExosRmEWg',
    'Set tables on an outdoor patio',
    'David Todd McCarty',
  ),
} satisfies Record<string, PhotoSource>

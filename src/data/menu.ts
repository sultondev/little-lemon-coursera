import { photos, type PhotoSource } from './photos'

export type Dish = {
  id: string
  name: string
  price: number
  description: string
  photoLabel: string
  photo: PhotoSource
}

export const specials: Dish[] = [
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    price: 12.99,
    description:
      'Crisp lettuce, peppers, olives and our Chicago-style feta, finished with garlic-rosemary croutons.',
    photoLabel: 'greek salad',
    photo: photos.greekSalad,
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: 5.99,
    description:
      'Grilled bread rubbed with garlic, olive oil and sea salt, topped with ripe tomatoes and basil.',
    photoLabel: 'bruschetta',
    photo: photos.bruschetta,
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon Dessert',
    price: 5.0,
    description:
      "Straight from grandma's recipe book — every ingredient sourced as authentically as can be.",
    photoLabel: 'lemon cake',
    photo: photos.lemonDessert,
  },
]

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

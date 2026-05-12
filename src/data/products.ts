export type Product = {
  id: string
  name: string
  description: string
  price: string
  category: string
  image: string
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Everyday Tote Bag',
    description: 'A lightweight canvas tote for daily errands, work, or school.',
    price: '$24.99',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523206489230-c012c1abf08d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'p2',
    name: 'Wireless Earbuds',
    description: 'Comfortable noise-isolating earbuds with long battery life.',
    price: '$79.99',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'p3',
    name: 'Plant-Based Candle',
    description: 'A calming soy candle with citrus and cedarwood notes.',
    price: '$18.50',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'p4',
    name: 'Minimal Watch',
    description: 'A slim, modern watch with a matte finish and leather strap.',
    price: '$149.00',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1518543951600-9b7dc1653c30?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'p5',
    name: 'Ceramic Mug Set',
    description: 'Two handcrafted mugs with a clean, modern shape.',
    price: '$34.00',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'p6',
    name: 'Travel Journal',
    description: 'A hardcover notebook for notes, sketches, and travel plans.',
    price: '$22.75',
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80',
  },
]

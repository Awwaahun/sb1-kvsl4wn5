import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    category: 'Electronics',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life.',
    price: 249.99,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg',
    category: 'Electronics',
    rating: 4.6,
    reviews: 892,
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, sustainable organic cotton t-shirt in multiple colors. Perfect for everyday wear.',
    price: 29.99,
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
    category: 'Clothing',
    rating: 4.4,
    reviews: 356,
    inStock: true
  },
  {
    id: '4',
    name: 'Premium Leather Backpack',
    description: 'Handcrafted leather backpack with laptop compartment and lifetime warranty.',
    price: 189.99,
    originalPrice: 249.99,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg',
    category: 'Accessories',
    rating: 4.9,
    reviews: 623,
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Ceramic Coffee Mug Set',
    description: 'Beautiful handmade ceramic coffee mugs. Set of 4 in assorted earth tones.',
    price: 39.99,
    image: 'https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg',
    category: 'Home',
    rating: 4.7,
    reviews: 234,
    inStock: true
  },
  {
    id: '6',
    name: 'Wireless Phone Charger',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    price: 49.99,
    image: 'https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg',
    category: 'Electronics',
    rating: 4.3,
    reviews: 567,
    inStock: true
  },
  {
    id: '7',
    name: 'Designer Sunglasses',
    description: 'UV-protected designer sunglasses with polarized lenses and titanium frame.',
    price: 159.99,
    image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg',
    category: 'Accessories',
    rating: 4.5,
    reviews: 445,
    inStock: false
  },
  {
    id: '8',
    name: 'Aromatherapy Candle Collection',
    description: 'Set of 3 natural soy candles with essential oils. Lavender, eucalyptus, and vanilla scents.',
    price: 59.99,
    image: 'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg',
    category: 'Home',
    rating: 4.8,
    reviews: 312,
    inStock: true
  }
];

export const categories = ['All', 'Electronics', 'Clothing', 'Accessories', 'Home'];
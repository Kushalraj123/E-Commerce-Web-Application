const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const CATEGORIES = [
  'Clothes', 'Electronics', 'Makeup', 'Jewelry', 'Furniture', 
  'Groceries', 'Sports', 'Toys', 'Health', 'Automotive', 
  'Books', 'Pet Supplies', 'Audio', 'Laptops', 'Gaming', 'Home Office', 'Mobile'
]

const PRODUCT_DATA = {
  'Clothes': {
    names: ['Urban', 'Silk', 'Linen', 'Denim', 'Velvet'],
    descriptions: ['Premium fabric for ultimate comfort.', 'Sleek design for the modern era.', 'Timeless style and durability.'],
    images: [
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Electronics': {
    names: ['Nexus', 'Quantum', 'Pulse', 'Orbit', 'Sync'],
    descriptions: ['State-of-the-art technology.', 'Seamless integration.', 'Power and performance redefined.'],
    images: [
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Makeup': {
    names: ['Glow', 'Blush', 'Velvet', 'Lustre', 'Prism'],
    descriptions: ['Radiant finish.', 'Long-lasting colors.', 'Natural beauty essentials.'],
    images: [
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Jewelry': {
    names: ['Ember', 'Frost', 'Glimmer', 'Solace', 'Aura'],
    descriptions: ['Handcrafted precious metals.', 'Sparkle that lasts.', 'Elegant design.'],
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Furniture': {
    names: ['Loft', 'Haven', 'Apex', 'Nordic', 'Vista'],
    descriptions: ['Modern minimalist design.', 'Comfort meets elegance.', 'Perfect for any space.'],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Groceries': {
    names: ['Fresh', 'Organic', 'Pure', 'Nature', 'Prime'],
    descriptions: ['Farm-to-table freshness.', 'Locally sourced.', 'The finest quality.'],
    images: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1506617564039-2f3b650ad755?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1471193945908-3461e9da1c52?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Sports': {
    names: ['Elite', 'Swift', 'Force', 'Peak', 'Active'],
    descriptions: ['Peak performance.', 'Lightweight materials.', 'Built for intensity.'],
    images: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1534438327216-b0244743f7ce?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1461896704190-3213c9ad99ae?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Toys': {
    names: ['Play', 'Imagination', 'Joy', 'Spark', 'Wonder'],
    descriptions: ['Spark creativity.', 'Safe and durable.', 'Fun for all ages.'],
    images: [
      'https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558877385-81a09501c03b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1566576721346-d3a8271ca58c?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Health': {
    names: ['Vital', 'Zen', 'Pure', 'Heal', 'Wellness'],
    descriptions: ['Healthy lifestyle.', 'Clinically tested.', 'Your partner in wellness.'],
    images: [
      'https://images.unsplash.com/photo-1505751172107-573225ad4b71?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526256262350-7d1273f22026?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Automotive': {
    names: ['Drive', 'Turbo', 'Shift', 'Edge', 'Apex'],
    descriptions: ['Premium vehicle care.', 'High-performance parts.', 'Engineered for excellence.'],
    images: [
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Books': {
    names: ['Tale', 'Legend', 'Knowledge', 'Wisdom', 'Insight'],
    descriptions: ['Captivating journey.', 'Enlightening words.', 'Expand your horizons.'],
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524995938171-4434404632a0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1495442358998-c01d00e126df?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Pet Supplies': {
    names: ['Paws', 'Loyal', 'Tail', 'Comfort', 'Pure'],
    descriptions: ['Best for your friends.', 'Nutritious treats.', 'Care you can trust.'],
    images: [
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1537151472318-eeaf529f7b09?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Audio': {
    names: ['Sonic', 'Echo', 'Vibe', 'Aura', 'Flow'],
    descriptions: ['High-fidelity sound.', 'Noise-cancelling.', 'Pure audio bliss.'],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Laptops': {
    names: ['Zenith', 'Apex', 'Nova', 'Ultra', 'Pro'],
    descriptions: ['Computing on the go.', 'Slim and lightweight.', 'Exceptional battery life.'],
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Gaming': {
    names: ['Quest', 'Titan', 'Xenon', 'Fury', 'Rage'],
    descriptions: ['Ultimate gaming experience.', 'High refresh rate support.', 'Precision control.'],
    images: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Home Office': {
    names: ['Ergo', 'Flow', 'Task', 'Focus', 'Base'],
    descriptions: ['Productivity optimized.', 'Ergonomic comfort.', 'Sleek workspace.'],
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'Mobile': {
    names: ['Pixel', 'Edge', 'Nexus', 'Prime', 'Wave'],
    descriptions: ['Connected everywhere.', 'Stunning display.', 'All-day battery.'],
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&q=80&w=800'
    ]
  }
}





async function main() {
  console.log('Start seeding...')

  // Clear existing order items, orders, and products
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  console.log('Deleted existing order items, orders, and products')

  const products = []
  for (let i = 1; i <= 4000; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
    const data = PRODUCT_DATA[category] || PRODUCT_DATA['Audio']
    
    const name = `${data.names[Math.floor(Math.random() * data.names.length)]} ${data.names[Math.floor(Math.random() * data.names.length)]} ${i}`
    const description = data.descriptions[Math.floor(Math.random() * data.descriptions.length)]
    const priceINR = Math.floor(Math.random() * 5000) + 499 // Affordable range: 499 to 5499 INR
    const image = data.images[Math.floor(Math.random() * data.images.length)]
    const stock = Math.floor(Math.random() * 100)


    products.push({
      name,
      description,
      price: priceINR,
      image,
      category,
      stock
    })

    // Batch insert every 100 products
    if (products.length === 100) {
      await prisma.product.createMany({
        data: products
      })
      products.length = 0
      console.log(`Inserted ${i} products...`)
    }
  }


  // Insert remaining products if any
  if (products.length > 0) {
    await prisma.product.createMany({
      data: products
    })
  }

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

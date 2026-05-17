const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function check() {
  const product = await prisma.product.findFirst()
  console.log('Sample Product:', JSON.stringify(product, null, 2))
}

check()
  .finally(() => prisma.$disconnect())

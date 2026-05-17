import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'

export async function POST(request) {
  try {
    const body = await request.json()
    const { userId, items, total, status } = body

    if (!userId || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing order details' }, { status: 400 })
    }

    // Create order and items in a transaction
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId,
          total,
          status: status || 'PENDING',
          items: {
            create: items.map(item => ({
              productId: item.id,
              quantity: item.quantity,
              price: item.price
            }))
          }
        },
        include: {
          items: true
        }
      })
      return newOrder
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('SERVER ERROR CREATING ORDER:', error)
    return NextResponse.json({ 
      error: 'Failed to place order',
      details: error.message 
    }, { status: 500 })
  }
}

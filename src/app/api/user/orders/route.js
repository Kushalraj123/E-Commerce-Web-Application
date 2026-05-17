import { NextResponse } from 'next/server'
import prisma from '../../../../lib/prisma'
import { headers } from 'next/headers'

// This is a simplified version since we don't have a real session middleware yet
// In a real app, you'd get the user ID from a secure cookie/token
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('SERVER ERROR FETCHING USER ORDERS:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch orders' 
    }, { status: 500 })
  }
}

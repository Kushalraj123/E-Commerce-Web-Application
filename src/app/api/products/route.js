import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || 'All'

    const skip = (page - 1) * limit

    const where = {
      AND: [
        search ? { name: { contains: search } } : {},
        category !== 'All' ? { category: category } : {}
      ]
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('SERVER ERROR FETCHING PRODUCTS:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch products',
      details: error.message 
    }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, description, price, image, category, rating, reviews, stock } = body

    if (!name || !price || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const product = await prisma.product.create({
      data: {
        name,
        description: description || '',
        price: parseFloat(price),
        image: image || '',
        category,
        rating: parseFloat(rating || 0),
        reviews: parseInt(reviews || 0),
        stock: parseInt(stock || 0)
      }
    })


    return NextResponse.json(product)
  } catch (error) {
    console.error('SERVER ERROR CREATING PRODUCT:', error)
    return NextResponse.json({ 
      error: 'Failed to create product',
      details: error.message 
    }, { status: 500 })
  }
}

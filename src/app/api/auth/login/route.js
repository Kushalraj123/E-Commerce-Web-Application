import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  try {
    const { email, password, role: requiredRole } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    // Role validation
    if (requiredRole && user.role !== requiredRole) {
      return NextResponse.json({ 
        error: `Access denied. This login is for ${requiredRole.toLowerCase()}s only.` 
      }, { status: 403 })
    }

    // Success response
    return NextResponse.json({ 
      message: 'Logged in successfully',
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

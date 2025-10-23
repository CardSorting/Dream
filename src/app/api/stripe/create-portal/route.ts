import { NextRequest, NextResponse } from 'next/server'
import { stripeUtils } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customerId } = body

    if (!customerId) {
      return NextResponse.json(
        { error: 'Customer ID is required' },
        { status: 400 }
      )
    }

    const returnUrl = `${request.nextUrl.origin}/dashboard`

    const session = await stripeUtils.createPortalSession(
      customerId,
      returnUrl
    )

    return NextResponse.json({
      success: true,
      data: {
        url: session.url,
      },
    })

  } catch (error) {
    console.error('Stripe portal creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create portal session' },
      { status: 500 }
    )
  }
}

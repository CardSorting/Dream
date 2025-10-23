import { NextRequest, NextResponse } from 'next/server'
import { stripe, stripeUtils, STRIPE_PRICES } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { priceId, userId } = body

    if (!priceId || !userId) {
      return NextResponse.json(
        { error: 'Price ID and User ID are required' },
        { status: 400 }
      )
    }

    // Validate price ID
    const validPriceIds = Object.values(STRIPE_PRICES)
    if (!validPriceIds.includes(priceId)) {
      return NextResponse.json(
        { error: 'Invalid price ID' },
        { status: 400 }
      )
    }

    const successUrl = `${request.nextUrl.origin}/dashboard?success=true`
    const cancelUrl = `${request.nextUrl.origin}/pricing?canceled=true`

    const session = await stripeUtils.createCheckoutSession(
      priceId,
      userId,
      successUrl,
      cancelUrl
    )

    return NextResponse.json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    })

  } catch (error) {
    console.error('Stripe checkout creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}

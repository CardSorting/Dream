import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

// Server-side Stripe instance - lazy initialization
let stripeInstance: Stripe | null = null

export const getStripeInstance = (): Stripe => {
  if (!stripeInstance) {
    const secretKey = process.env.STRIPE_SECRET_KEY
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY environment variable is not set')
    }
    stripeInstance = new Stripe(secretKey, {
      apiVersion: '2025-09-30.clover',
    })
  }
  return stripeInstance
}

// Client-side Stripe instance
export const getStripe = () => {
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
}

// Stripe pricing IDs
export const STRIPE_PRICES = {
  BASIC: process.env.STRIPE_PRICE_BASIC!,
  PREMIUM: process.env.STRIPE_PRICE_PREMIUM!,
  PRO: process.env.STRIPE_PRICE_PRO!,
  UNLIMITED: process.env.STRIPE_PRICE_UNLIMITED!,
} as const

export type StripePriceId = keyof typeof STRIPE_PRICES

// Utility functions for Stripe operations
export const stripeUtils = {
  async createCheckoutSession(priceId: string, userId: string, successUrl: string, cancelUrl: string) {
    try {
      const stripe = getStripeInstance()
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          userId,
        },
      })
      return session
    } catch (error) {
      console.error('Stripe checkout session creation error:', error)
      throw error
    }
  },

  async createPortalSession(customerId: string, returnUrl: string) {
    try {
      const stripe = getStripeInstance()
      const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      })
      return session
    } catch (error) {
      console.error('Stripe portal session creation error:', error)
      throw error
    }
  },

  verifyWebhookSignature(payload: string | Buffer, signature: string) {
    try {
      const stripe = getStripeInstance()
      const webhook = stripe.webhooks.constructEvent(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      )
      return webhook
    } catch (error) {
      console.error('Stripe webhook verification error:', error)
      throw error
    }
  }
}

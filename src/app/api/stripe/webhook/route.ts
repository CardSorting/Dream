import { NextRequest, NextResponse } from 'next/server'
import { stripeUtils } from '@/lib/stripe'
import { getSupabaseAdminClient } from '@/lib/supabase'
import { DatabaseService } from '@/lib/database'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe signature' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    const event = stripeUtils.verifyWebhookSignature(body, signature)

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        
        if (session.metadata?.userId) {
          // Update user subscription status
          await DatabaseService.updateUserSubscription(session.metadata.userId, {
            subscription_status: 'active',
            stripe_customer_id: session.customer as string,
            subscription_plan: session.metadata?.plan || 'basic',
            subscription_start_date: new Date().toISOString()
          })

          // Create subscription record
          if (session.subscription) {
            await DatabaseService.createSubscription({
              user_id: session.metadata.userId,
              stripe_subscription_id: session.subscription as string,
              stripe_customer_id: session.customer as string,
              stripe_price_id: session.metadata?.priceId || '',
              plan_name: session.metadata?.plan || 'basic',
              status: 'active',
              current_period_start: new Date().toISOString(),
              current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
              metadata: session.metadata
            })
          }
        }

        break
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        
        // Update subscription record
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const sub = subscription as any
        await DatabaseService.updateSubscription(subscription.id, {
          status: subscription.status,
          current_period_start: new Date(sub.current_period_start * 1000).toISOString(),
          current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
          cancel_at_period_end: subscription.cancel_at_period_end,
          metadata: subscription.metadata
        })

        // Update user subscription status
        const supabaseAdmin = getSupabaseAdminClient()
        const { data: user } = await supabaseAdmin
          .from('users')
          .select('id')
          .eq('stripe_customer_id', subscription.customer)
          .single()

        if (user) {
          await DatabaseService.updateUserSubscription(user.id, {
            subscription_status: subscription.status,
            subscription_plan: subscription.metadata?.plan || 'basic',
            subscription_end_date: subscription.cancel_at_period_end 
              ? new Date(sub.current_period_end * 1000).toISOString()
              : undefined
          })
        }

        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        
        // Update subscription record
        await DatabaseService.updateSubscription(subscription.id, {
          status: 'canceled',
          canceled_at: new Date().toISOString()
        })

        // Update user subscription status
        const supabaseAdmin2 = getSupabaseAdminClient()
        const { data: user } = await supabaseAdmin2
          .from('users')
          .select('id')
          .eq('stripe_customer_id', subscription.customer)
          .single()

        if (user) {
          await DatabaseService.updateUserSubscription(user.id, {
            subscription_status: 'canceled',
            subscription_plan: 'free'
          })
        }

        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        
        // Update user subscription status
        const supabaseAdmin3 = getSupabaseAdminClient()
        const { data: user } = await supabaseAdmin3
          .from('users')
          .select('id')
          .eq('stripe_customer_id', invoice.customer)
          .single()

        if (user) {
          await DatabaseService.updateUserSubscription(user.id, {
            subscription_status: 'past_due'
          })
        }

        break
      }

      default:
        console.log(`Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Stripe webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    )
  }
}

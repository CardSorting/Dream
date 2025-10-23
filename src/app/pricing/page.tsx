'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, Star, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'

const plans = [
  {
    name: 'Basic',
    price: '$9',
    period: '/month',
    description: 'Perfect for getting started with AI art generation',
    features: [
      '100 image generations per month',
      'Standard quality (1024x1024)',
      'Basic video generation (1 per month)',
      'Email support',
      'Community access',
    ],
    popular: false,
    priceId: 'price_1SKm8nIA2zQnWbn5l1qHqnb1',
  },
  {
    name: 'Premium',
    price: '$29',
    period: '/month',
    description: 'Ideal for content creators and professionals',
    features: [
      '500 image generations per month',
      'High quality (1024x1024)',
      '5 video generations per month',
      'Priority support',
      'Advanced generation options',
      'Commercial license',
    ],
    popular: true,
    priceId: 'price_1SKm8oIA2zQnWbn5iZEnHcuK',
  },
  {
    name: 'Pro',
    price: '$79',
    period: '/month',
    description: 'For agencies and power users',
    features: [
      '2000 image generations per month',
      'Ultra high quality (1024x1024)',
      '20 video generations per month',
      'Priority support',
      'Custom generation parameters',
      'API access',
      'White-label options',
    ],
    popular: false,
    priceId: 'price_1SKm8oIA2zQnWbn59GzT1fvk',
  },
  {
    name: 'Unlimited',
    price: '$199',
    period: '/month',
    description: 'Unlimited everything for enterprise use',
    features: [
      'Unlimited image generations',
      'Unlimited video generations',
      'Highest quality settings',
      'Dedicated support',
      'Custom integrations',
      'On-premise deployment',
      'SLA guarantee',
    ],
    popular: false,
    priceId: 'price_1SKm8pIA2zQnWbn5SAIBDb07',
  },
]

export default function PricingPage() {
  const router = useRouter()

  const handleSubscribe = async (priceId: string) => {
    // Redirect to login - the middleware will handle auth check
    router.push('/auth/login?redirect=/pricing')
    
    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session')
      }

      // Redirect to Stripe checkout
      window.location.href = data.data.url
    } catch (error) {
      console.error('Subscription error:', error)
      alert('Failed to start subscription process. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-nature relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-honey-gold/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-pollen-yellow/20 via-transparent to-transparent"></div>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-bee-black mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-bee-black-light max-w-2xl mx-auto">
            Select the perfect plan for your AI art generation needs. 
            All plans include access to our advanced ComfyUI and video generation features.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative hover:shadow-honeycomb animate-bee-hover ${plan.popular ? 'border-honey-gold shadow-honeycomb scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-honey text-wing-white px-bee-md py-1 rounded-bee-2xl text-sm font-medium flex items-center gap-1 shadow-soft">
                    <Star className="h-3 w-3" />
                    Popular
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-bee-black">{plan.price}</span>
                  <span className="text-bee-black-light">{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-leaf-green mt-0.5 shrink-0" />
                      <span className="text-sm text-bee-black-light">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  onClick={() => handleSubscribe(plan.priceId)}
                  className={`w-full animate-bee-bounce ${
                    plan.popular 
                      ? 'bg-gradient-honey hover:shadow-honeycomb' 
                      : 'bg-bee-black hover:bg-bee-black-dark'
                  }`}
                >
                  {plan.popular ? (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Get Started
                    </>
                  ) : (
                    'Choose Plan'
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-bee-black text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-bee-black mb-2">
                Can I change my plan anytime?
              </h3>
              <p className="text-sm text-bee-black-light">
                Yes, you can upgrade or downgrade your plan at any time. 
                Changes take effect immediately and billing is prorated.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-bee-black mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-sm text-bee-black-light">
                We accept all major credit cards through Stripe. 
                We also support PayPal for select plans.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-bee-black mb-2">
                Is there a free trial?
              </h3>
              <p className="text-sm text-bee-black-light">
                Yes! All plans come with a 7-day free trial. 
                No credit card required to start.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-bee-black mb-2">
                Can I cancel anytime?
              </h3>
              <p className="text-sm text-bee-black-light">
                Absolutely. You can cancel your subscription at any time 
                and continue using the service until the end of your billing period.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Palette, Video, Zap, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-nature relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-honey-gold/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-pollen-yellow/20 via-transparent to-transparent"></div>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-bee-black mb-6">
              Create Stunning AI Art with{' '}
              <span className="text-honey-gold">DreamBees</span>
            </h1>
            <p className="text-xl text-bee-black-light mb-8 max-w-2xl mx-auto">
              Transform your imagination into reality with our advanced AI-powered art generation platform. 
              Create beautiful images and videos with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/generate">
                <Button size="lg" className="bg-gradient-honey hover:shadow-honeycomb text-lg px-bee-2xl py-3 animate-bee-bounce">
                  <Palette className="mr-2 h-5 w-5" />
                  Start Creating Art
                </Button>
              </Link>
              <Link href="/video">
                <Button size="lg" variant="outline" className="text-lg px-bee-2xl py-3 border-honey-gold text-honey-gold hover:bg-honey-gold hover:text-wing-white">
                  <Video className="mr-2 h-5 w-5" />
                  Generate Videos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-bee-black mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-bee-black-light max-w-2xl mx-auto">
              Everything you need to create professional AI-generated content
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-honeycomb animate-bee-hover">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-gradient-honey rounded-bee-lg flex items-center justify-center mb-4 shadow-soft">
                  <Palette className="h-6 w-6 text-wing-white" />
                </div>
                <CardTitle>AI Image Generation</CardTitle>
                <CardDescription>
                  Create stunning images with our advanced ComfyUI integration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-bee-black-light space-y-2">
                  <li>• High-quality image generation</li>
                  <li>• Multiple art styles</li>
                  <li>• Customizable parameters</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-honeycomb animate-bee-hover">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-gradient-pollen rounded-bee-lg flex items-center justify-center mb-4 shadow-soft">
                  <Video className="h-6 w-6 text-wing-white" />
                </div>
                <CardTitle>Video Generation</CardTitle>
                <CardDescription>
                  Transform text prompts into dynamic video content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-bee-black-light space-y-2">
                  <li>• Text-to-video generation</li>
                  <li>• Multiple resolutions</li>
                  <li>• Fast processing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-honeycomb animate-bee-hover">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-gradient-wings rounded-bee-lg flex items-center justify-center mb-4 shadow-soft">
                  <Zap className="h-6 w-6 text-honey-gold" />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Powered by Redis caching and optimized infrastructure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-bee-black-light space-y-2">
                  <li>• Redis caching</li>
                  <li>• CDN delivery</li>
                  <li>• Global infrastructure</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-wings backdrop-blur-sm border border-wing-white-dark/30 rounded-bee-2xl shadow-honeycomb">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-honey-gold mb-2">10K+</div>
              <div className="text-bee-black-light">Images Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-honey-gold mb-2">1K+</div>
              <div className="text-bee-black-light">Happy Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-honey-gold mb-2">99.9%</div>
              <div className="text-bee-black-light">Uptime</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 text-center">
          <h2 className="text-3xl font-bold text-bee-black mb-4">
            Ready to Create Amazing Art?
          </h2>
          <p className="text-lg text-bee-black-light mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already using DreamBees to bring their ideas to life
          </p>
          <Link href="/pricing">
            <Button size="lg" className="bg-gradient-honey hover:shadow-honeycomb text-lg px-bee-2xl py-3 animate-bee-bounce">
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
          </Link>
        </section>
      </main>
    </div>
  )
}

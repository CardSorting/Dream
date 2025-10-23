# DreamBees Art - AI-Powered Creative Platform

A modern Next.js application that integrates multiple microservices for AI-powered art and video generation. Built with TypeScript, Tailwind CSS, and a comprehensive set of APIs.

## Features

- 🎨 **AI Image Generation** - Create stunning images with ComfyUI integration
- 🎬 **AI Video Generation** - Transform text prompts into dynamic videos with RunPod
- 💳 **Stripe Integration** - Complete payment processing with subscription management
- 🗄️ **Supabase Database** - User management and data storage
- ⚡ **Redis Caching** - Fast response times with intelligent caching
- 🌐 **BunnyCDN** - Global content delivery for media files
- 🎨 **Modern UI** - Beautiful, responsive interface with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Caching**: Redis
- **Payments**: Stripe
- **AI Services**: ComfyUI, RunPod
- **CDN**: BunnyCDN
- **Authentication**: Supabase Auth

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Redis instance
- Supabase account
- Stripe account
- ComfyUI endpoint
- RunPod account
- BunnyCDN account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd dreambees-art
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the provided `.env.local` file and ensure all the following variables are set:
   
   ```env
   # Redis
   REDIS_URL=your_redis_url
   
   # ComfyUI
   COMFYUI_ENDPOINT=your_comfyui_endpoint
   
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   
   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   STRIPE_PRICE_BASIC=your_basic_price_id
   STRIPE_PRICE_PREMIUM=your_premium_price_id
   STRIPE_PRICE_PRO=your_pro_price_id
   STRIPE_PRICE_UNLIMITED=your_unlimited_price_id
   
   # RunPod
   RUNPOD_API_KEY=your_runpod_api_key
   RUNPOD_VIDEO_ENDPOINT_ID=your_runpod_video_endpoint
   
   # BunnyCDN
   USE_BUNNYCDN=true
   BUNNYCDN_STORAGE_ZONE=your_storage_zone
   BUNNYCDN_API_KEY=your_bunnycdn_api_key
   BUNNYCDN_REGION=your_region
   BUNNYCDN_PULL_ZONE=your_pull_zone
   BUNNYCDN_CUSTOM_DOMAIN=your_custom_domain
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## API Endpoints

### Image Generation
- `POST /api/generate-image` - Generate AI images using ComfyUI

### Video Generation
- `POST /api/generate-video` - Start video generation using RunPod
- `GET /api/generate-video?job_id=<id>` - Check video generation status

### Stripe Integration
- `POST /api/stripe/create-checkout` - Create Stripe checkout session
- `POST /api/stripe/create-portal` - Create customer portal session
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── generate/          # Image generation page
│   ├── video/             # Video generation page
│   ├── pricing/           # Pricing page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # UI components (Button, Card, etc.)
│   └── navigation.tsx    # Navigation component
└── lib/                  # Utility libraries
    ├── supabase.ts       # Supabase client
    ├── stripe.ts         # Stripe integration
    ├── redis.ts          # Redis client
    ├── comfyui.ts        # ComfyUI integration
    ├── runpod.ts         # RunPod integration
    ├── bunnycdn.ts       # BunnyCDN integration
    └── utils.ts          # Utility functions
```

## Key Features

### AI Image Generation
- Integration with ComfyUI for high-quality image generation
- Caching with Redis for improved performance
- Automatic upload to BunnyCDN for fast delivery

### AI Video Generation
- RunPod integration for video generation
- Real-time status tracking
- Automatic CDN upload upon completion

### Payment Processing
- Complete Stripe integration with webhooks
- Multiple subscription tiers
- Customer portal for subscription management

### Performance Optimization
- Redis caching for API responses
- CDN delivery for media files
- Optimized image and video handling

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Setup

Make sure all required services are properly configured:

1. **Supabase**: Set up your database tables and RLS policies
2. **Stripe**: Configure your products, prices, and webhooks
3. **Redis**: Ensure your Redis instance is accessible
4. **ComfyUI**: Verify your ComfyUI endpoint is working
5. **RunPod**: Set up your video generation endpoint
6. **BunnyCDN**: Configure your storage zones and domains

## Deployment

The application is ready for deployment on platforms like Vercel, Netlify, or any Node.js hosting service. Make sure to set all environment variables in your deployment environment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
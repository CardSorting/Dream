# Fly.io Deployment Guide

This guide will help you deploy your DreamBees Art application to Fly.io.

## Prerequisites

1. Install the Fly CLI: https://fly.io/docs/hands-on/install-flyctl/
2. Create a Fly.io account: https://fly.io/app/sign-up
3. Login to Fly.io: `fly auth login`

## Environment Variables

Your application requires the following environment variables. Set them using `fly secrets set`:

### Supabase Configuration
```bash
fly secrets set NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
fly secrets set NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
fly secrets set SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
fly secrets set SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Stripe Configuration
```bash
fly secrets set STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
fly secrets set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
fly secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

### Stripe Price IDs
```bash
fly secrets set STRIPE_PRICE_BASIC=price_your_basic_price_id
fly secrets set STRIPE_PRICE_PREMIUM=price_your_premium_price_id
fly secrets set STRIPE_PRICE_PRO=price_your_pro_price_id
fly secrets set STRIPE_PRICE_UNLIMITED=price_your_unlimited_price_id
```

### RunPod Configuration
```bash
fly secrets set RUNPOD_API_KEY=your_runpod_api_key
fly secrets set RUNPOD_VIDEO_ENDPOINT_ID=your_runpod_video_endpoint_id
```

### ComfyUI Configuration
```bash
fly secrets set COMFYUI_ENDPOINT=your_comfyui_endpoint_url
```

### BunnyCDN Configuration
```bash
fly secrets set BUNNYCDN_API_KEY=your_bunnycdn_api_key
fly secrets set BUNNYCDN_STORAGE_ZONE=your_bunnycdn_storage_zone
fly secrets set BUNNYCDN_REGION=your_bunnycdn_region
fly secrets set BUNNYCDN_PULL_ZONE=your_bunnycdn_pull_zone
fly secrets set BUNNYCDN_CUSTOM_DOMAIN=your_bunnycdn_custom_domain
```

### Redis Configuration
```bash
fly secrets set REDIS_URL=your_redis_url
```

## Deployment Steps

1. **Initialize Fly.io app** (if not already done):
   ```bash
   fly launch --no-deploy
   ```

2. **Set all environment variables** using the commands above

3. **Deploy the application**:
   ```bash
   fly deploy
   ```

   Or use the npm script:
   ```bash
   npm run deploy
   ```

4. **Check deployment status**:
   ```bash
   fly status
   ```

5. **View logs**:
   ```bash
   fly logs
   ```

## Configuration Files

The following files have been created for Fly.io deployment:

- `Dockerfile` - Multi-stage Docker build for optimized production image
- `fly.toml` - Fly.io configuration file
- `.dockerignore` - Files to exclude from Docker build
- `next.config.ts` - Updated with standalone output for Docker

## App Configuration

The app is configured with:
- **App name**: `dreambees-art`
- **Primary region**: `sjc` (San Jose, California)
- **Memory**: 1024MB
- **CPU**: 1 shared CPU
- **Auto-scaling**: Enabled (min 0 machines, auto start/stop)

## Custom Domain (Optional)

To add a custom domain:

1. Add your domain to Fly.io:
   ```bash
   fly certs add yourdomain.com
   ```

2. Update your DNS records as instructed by Fly.io

## Monitoring

- View app metrics: `fly dashboard`
- Check app status: `fly status`
- View logs: `fly logs`
- SSH into app: `fly ssh console`

## Troubleshooting

- If deployment fails, check logs: `fly logs`
- Verify environment variables: `fly secrets list`
- Check app health: `fly status`
- Restart app if needed: `fly apps restart`

## Scaling

To scale your application:

```bash
# Scale to 2 instances
fly scale count 2

# Scale memory
fly scale memory 2048

# Scale CPU
fly scale vm shared-cpu-2x
```

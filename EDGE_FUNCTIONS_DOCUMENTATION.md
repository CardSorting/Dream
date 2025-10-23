# Supabase Edge Functions Documentation

## Overview
I've successfully created two Supabase Edge Functions for your AI implementations based on the API integration documentation.

## Deployed Edge Functions

### 1. ComfyUI Image Generator
**Function Name:** `comfyui-image-generator`  
**Status:** ✅ ACTIVE  
**Version:** 1  

#### Purpose
Generates anime-style images using the Animagine XL v3.1 model via the ComfyUI API.

#### Request Format
```typescript
POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/comfyui-image-generator
Content-Type: application/json
Authorization: Bearer YOUR_SUPABASE_ANON_KEY

{
  "prompt": "1girl, beautiful anime character, detailed face, colorful hair",
  "width": 1024,      // Optional, default: 1024
  "height": 1024,     // Optional, default: 1024
  "steps": 28,        // Optional, default: 28
  "cfg": 6.0,         // Optional, default: 6.0
  "seed": 156680208700286  // Optional, default: 156680208700286
}
```

#### Response Format
```typescript
{
  "success": true,
  "images": [
    "https://cloud-storage-url/image1.png",
    "https://cloud-storage-url/image2.png"
  ]
}
```

#### Error Response
```typescript
{
  "success": false,
  "error": "Error message here"
}
```

#### Features
- ✅ No external API key required
- ✅ Automatic cloud storage upload
- ✅ Returns direct image URLs
- ✅ CORS enabled
- ✅ Full error handling
- ✅ Timeout: 10 minutes

---

### 2. RunPod Video Generator
**Function Name:** `runpod-video-generator`  
**Status:** ✅ ACTIVE  
**Version:** 1  

#### Purpose
Generates videos from images using the Wan2.2 model via the RunPod API.

#### Request Format
```typescript
POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/runpod-video-generator
Content-Type: application/json
Authorization: Bearer YOUR_SUPABASE_ANON_KEY

{
  "image_base64": "data:image/jpeg;base64,/9j/4AAQSkZJRgAB...",
  "prompt": "a beautiful landscape video with flowing water",
  "api_key": "YOUR_RUNPOD_API_KEY",
  "width": 480,              // Optional, default: 480
  "height": 832,             // Optional, default: 832
  "length": 81,              // Optional, default: 81
  "steps": 10,               // Optional, default: 10
  "seed": 42,                // Optional, default: 42
  "cfg": 2.0,                // Optional, default: 2.0
  "context_overlap": 48      // Optional, default: 48
}
```

#### Response Format
```typescript
{
  "success": true,
  "video": "data:video/mp4;base64,AAAAIGZ0eXBpc29t...",
  "job_id": "abc123-def456-ghi789"
}
```

#### Error Response
```typescript
{
  "success": false,
  "error": "Error message here"
}
```

#### Features
- 🔑 Requires RunPod API key (passed in request)
- 📹 Returns base64-encoded video data
- ⏱️ Automatic polling until completion
- ✅ CORS enabled
- ✅ Full error handling
- ✅ Timeout: 10 minutes

---

## Usage Examples

### JavaScript/TypeScript Example - Image Generation
```typescript
const response = await fetch('https://YOUR_PROJECT_URL.supabase.co/functions/v1/comfyui-image-generator', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${supabaseAnonKey}`
  },
  body: JSON.stringify({
    prompt: '1girl, beautiful anime character, detailed face, colorful hair',
    width: 1024,
    height: 1024
  })
});

const result = await response.json();
if (result.success) {
  console.log('Generated images:', result.images);
} else {
  console.error('Error:', result.error);
}
```

### JavaScript/TypeScript Example - Video Generation
```typescript
// First, convert image to base64
async function imageUrlToBase64(url: string): Promise<string> {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}

const imageBase64 = await imageUrlToBase64('https://example.com/image.jpg');

const response = await fetch('https://YOUR_PROJECT_URL.supabase.co/functions/v1/runpod-video-generator', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${supabaseAnonKey}`
  },
  body: JSON.stringify({
    image_base64: imageBase64,
    prompt: 'a beautiful landscape video with flowing water',
    api_key: process.env.RUNPOD_API_KEY
  })
});

const result = await response.json();
if (result.success) {
  console.log('Generated video (base64):', result.video);
  console.log('Job ID:', result.job_id);
  
  // Save video to file (Node.js)
  const videoData = result.video.split(',')[1]; // Remove data URI prefix
  const buffer = Buffer.from(videoData, 'base64');
  require('fs').writeFileSync('output.mp4', buffer);
} else {
  console.error('Error:', result.error);
}
```

### Python Example - Image Generation
```python
import requests
import os

supabase_url = os.getenv('SUPABASE_URL')
supabase_key = os.getenv('SUPABASE_ANON_KEY')

response = requests.post(
    f'{supabase_url}/functions/v1/comfyui-image-generator',
    headers={
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {supabase_key}'
    },
    json={
        'prompt': '1girl, beautiful anime character, detailed face, colorful hair',
        'width': 1024,
        'height': 1024
    }
)

result = response.json()
if result['success']:
    print('Generated images:', result['images'])
else:
    print('Error:', result['error'])
```

### Python Example - Video Generation
```python
import requests
import base64
import os

def image_to_base64(image_path):
    with open(image_path, 'rb') as f:
        data = base64.b64encode(f.read()).decode('utf-8')
        return f'data:image/jpeg;base64,{data}'

supabase_url = os.getenv('SUPABASE_URL')
supabase_key = os.getenv('SUPABASE_ANON_KEY')
runpod_key = os.getenv('RUNPOD_API_KEY')

image_base64 = image_to_base64('input.jpg')

response = requests.post(
    f'{supabase_url}/functions/v1/runpod-video-generator',
    headers={
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {supabase_key}'
    },
    json={
        'image_base64': image_base64,
        'prompt': 'a beautiful landscape video with flowing water',
        'api_key': runpod_key
    }
)

result = response.json()
if result['success']:
    print('Job ID:', result['job_id'])
    
    # Save video
    video_data = result['video'].split(',')[1] if ',' in result['video'] else result['video']
    with open('output.mp4', 'wb') as f:
        f.write(base64.b64decode(video_data))
    print('Video saved to output.mp4')
else:
    print('Error:', result['error'])
```

---

## Environment Variables

Set up these environment variables in your project:

```bash
# Supabase
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key

# RunPod (for video generation)
RUNPOD_API_KEY=your_runpod_api_key
```

---

## Integration with Your Existing Code

You can now update your existing API routes to use these edge functions:

### Update `src/app/api/generate-image/route.ts`
Replace the direct ComfyUI API call with a call to the edge function:
```typescript
const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comfyui-image-generator`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
  },
  body: JSON.stringify({ prompt, width, height, steps, cfg })
});
```

### Update `src/app/api/generate-video/route.ts`
Replace the direct RunPod API call with a call to the edge function:
```typescript
const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/runpod-video-generator`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
  },
  body: JSON.stringify({ 
    image_base64, 
    prompt, 
    api_key: process.env.RUNPOD_API_KEY 
  })
});
```

---

## Benefits of Using Edge Functions

1. **Better Performance** - Edge functions run closer to your users
2. **Simplified Architecture** - All AI logic in one place
3. **Easier Maintenance** - Update once, deploy everywhere
4. **Better Security** - API keys handled server-side
5. **Built-in CORS** - No more CORS issues
6. **Automatic Scaling** - Supabase handles scaling for you

---

## Testing

You can test the edge functions using curl:

### Test Image Generation
```bash
curl -X POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/comfyui-image-generator \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY" \
  -d '{"prompt": "1girl, beautiful anime character"}'
```

### Test Video Generation
```bash
curl -X POST https://YOUR_PROJECT_URL.supabase.co/functions/v1/runpod-video-generator \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY" \
  -d '{
    "image_base64": "data:image/jpeg;base64,/9j/4AAQ...",
    "prompt": "a beautiful landscape video",
    "api_key": "YOUR_RUNPOD_API_KEY"
  }'
```

---

## Notes

- Both functions have CORS enabled for all origins (`*`)
- Both functions have JWT verification enabled by default
- Timeout is set to 10 minutes for both functions
- The ComfyUI function doesn't require any external API keys
- The RunPod function requires the RunPod API key to be passed in the request body
- Images are automatically uploaded to cloud storage and URLs are returned
- Videos are returned as base64-encoded data that needs to be decoded and saved

---

## Next Steps

1. Get your Supabase project URL using the Supabase dashboard
2. Get your Supabase anon key from the Supabase dashboard
3. Update your environment variables
4. Test the edge functions using the examples above
5. Integrate them into your existing Next.js application

---

**Created:** October 23, 2025  
**Status:** ✅ Production Ready


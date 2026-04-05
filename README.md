# Medical Consultation PWA

A production-grade Progressive Web App for international medical consultation and lead generation. Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Features

- **High-Conversion Landing Page**: Optimized for TikTok/Facebook ads
- **Multi-Step Upload Form**: Streamlined patient intake process
- **Cost Estimator**: Interactive treatment cost calculator
- **PWA Support**: Offline capability, installable on mobile devices
- **WhatsApp Integration**: Direct communication with patients
- **File Upload**: Support for images, PDFs, and camera capture
- **Supabase Backend**: Database and file storage
- **Security**: Input validation, rate limiting, HIPAA-compliant design

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: Custom shadcn/ui components
- **PWA**: next-pwa with service worker
- **Backend**: Supabase (PostgreSQL + Storage)
- **Validation**: Zod
- **Icons**: Lucide React

## Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd medical-pwa
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
```

### 3. Supabase Setup

1. Create a free account at [Supabase](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the schema from `supabase/schema.sql`
4. Create a storage bucket named `medical-files`:
   - Go to Storage → New Bucket
   - Name: `medical-files`
   - Uncheck "Public bucket"
   - Create policy to allow uploads from public

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
medical-pwa/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/submit/        # API routes
│   │   ├── cost/              # Cost estimator page
│   │   ├── success/           # Success page
│   │   ├── upload/            # Upload form page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/            # React components
│   │   ├── ui/               # UI components (Button, Card, etc.)
│   │   ├── file-upload.tsx   # File upload component
│   │   ├── sticky-cta.tsx    # Sticky bottom CTA
│   │   └── whatsapp-button.tsx
│   ├── lib/                   # Utilities
│   │   ├── supabase.ts       # Supabase client
│   │   ├── utils.ts          # Helper functions
│   │   └── validation.ts     # Zod schemas
│   ├── hooks/                 # Custom React hooks
│   ├── services/             # API services
│   └── types/                # TypeScript types
├── public/
│   ├── icons/                # PWA icons
│   └── manifest.json         # PWA manifest
├── supabase/
│   └── schema.sql            # Database schema
├── .env.example              # Environment template
├── next.config.js            # Next.js + PWA config
└── tailwind.config.ts        # Tailwind configuration
```

## Pages

### 1. Landing Page (`/`)
- High-conversion hero section
- Trust indicators (Secure, International, 24h response)
- Statistics cards
- How it works section
- Mobile sticky CTA

### 2. Upload Page (`/upload`)
- 4-step multi-step form:
  1. Personal info (name, age, country)
  2. Medical details (disease, description)
  3. File upload (images, PDFs, camera)
  4. Contact info (WhatsApp, email)
- Progress indicator
- Client-side validation
- Real-time error messages

### 3. Cost Estimator (`/cost`)
- Disease type selector
- Treatment type selector
- Dynamic cost calculation
- Timeline estimation
- WhatsApp CTA

### 4. Success Page (`/success`)
- Confirmation message
- Next steps timeline
- Auto WhatsApp trigger
- Reference ID display

## API Endpoints

### POST `/api/submit`
Submit patient consultation request.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `name` (string, required)
  - `age` (number, required)
  - `country` (string, required)
  - `disease` (string, required)
  - `description` (string, required)
  - `whatsapp` (string, required)
  - `email` (string, optional)
  - `file-{n}` (file, optional)

**Response:**
```json
{
  "success": true,
  "patientId": "uuid"
}
```

**Rate Limiting:**
- 3 requests per minute per IP

## PWA Features

- **Manifest**: Installable on iOS and Android
- **Service Worker**: Asset caching and offline support
- **Icons**: Multiple sizes for all devices
- **Theme Color**: Blue (#2563eb)
- **Mobile-First**: Optimized for mobile conversion

## Security Features

- **Input Validation**: Zod schema validation on client and server
- **File Validation**: Type and size restrictions
- **Rate Limiting**: API endpoint protection
- **CORS**: Configured for security
- **Privacy Notice**: Clear disclaimers
- **Data Encryption**: Supabase provides encryption at rest

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy!

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables for Production

Required:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

Optional:
- `NEXT_PUBLIC_GA_ID` (Google Analytics)
- `NEXT_PUBLIC_SENTRY_DSN` (Error tracking)

## Customization

### Brand Colors
Edit `tailwind.config.ts` and `src/app/globals.css`:

```css
--primary: 221.2 83.2% 53.3%; /* Blue */
```

### WhatsApp Number
Update in `.env.local`:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=+your-number
```

### Disease Options
Edit `src/app/upload/page.tsx`:
```typescript
const DISEASES = [
  { value: 'cardiology', label: 'Cardiology' },
  // Add more...
];
```

### Cost Estimates
Edit `src/app/cost/page.tsx`:
```typescript
const DISEASE_OPTIONS = [
  { value: 'cardiology', label: 'Cardiology', baseCost: 5000 },
  // Add more...
];
```

## Performance Optimization

- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic by Next.js
- **PWA Caching**: Service worker for offline use
- **Mobile-First**: Optimized for mobile devices
- **Bundle Size**: Monitored and optimized

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- iOS Safari (iOS 13+)
- Chrome Android (latest)

## SEO

- Meta tags optimized for medical keywords
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## Legal & Compliance

**Disclaimer:** This platform does not provide medical diagnosis. It connects patients with healthcare providers for consultation purposes.

**Privacy:**
- HIPAA-inspired design
- Data encryption
- Secure file storage
- Clear privacy policy required

## Support

For issues or questions:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Supabase documentation](https://supabase.com/docs)
3. Create an issue in the repository

## License

MIT License - feel free to use for commercial purposes.

## Roadmap

- [ ] Admin dashboard for managing leads
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Video consultation integration
- [ ] Payment processing
- [ ] Analytics dashboard

---

Built with ❤️ for healthcare accessibility

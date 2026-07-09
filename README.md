# Gold Coast Cleanouts

Production-ready Next.js starter for goldcoastcleanouts.com.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Deploy to Vercel and connect the domain `goldcoastcleanouts.com`.

## Required services for full backend
1. Resend: email notifications to info@goldcoastcleanouts.com
2. Twilio: SMS notifications to 203-814-6422
3. Supabase: stores quote leads for the dashboard

Copy `.env.example` to `.env.local` and add the real keys.

## Supabase setup
Create a Supabase project and run `supabase-schema.sql` in the SQL editor.

## Admin route
`/admin/leads` shows recent leads. Before launch, protect this route using Vercel password protection, middleware authentication, or Supabase Auth.

## Notes
Photo upload input is included on the public form. For production file storage, connect Supabase Storage or UploadThing before relying on image attachments.

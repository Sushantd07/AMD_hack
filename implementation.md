# Mumbai Nutri-Voice Implementation Details

## Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS
- **Backend/DB**: Supabase (Postgres + Storage + Auth)
- **AI Integration**: Gemini Flash (Multimodal Image + Voice processing)
- **UI Design**: ICARE Senior Healthcare Standards (Deep Blue/Teal) via Stitch MCP

## Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL`: `https://rcgonnkdnzkirzlrkmtc.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `sb_publishable_TyYbW5XGFoeQCHj4wAtBOw_TuJMV8Iu` (Provided as Publishable Key)
- `GEMINI_API_KEY`: `AIzaSyABrvfzr81SNjXun_35-TNcbx2BnMq55g4`

## Database Schema (Postgres)
### Table: `profiles`
- `id` (uuid, primary key, references auth.users)
- `height` (numeric)
- `weight` (numeric)
- `age` (int)
- `activity_level` (text)
- `rda_protein_target` (numeric) - *Derived from weight * 0.83*

### Table: `meal_logs`
- `id` (uuid, primary key)
- `user_id` (uuid, references auth.users)
- `image_url` (text)
- `voice_transcript` (text)
- `protein_g` (numeric)
- `calories` (numeric)
- `vibe_check` (text: 'healthy' | 'unhealthy')
- `created_at` (timestamp)

## Next Steps
1. **Initialize React App**: Setup Vite and Tailwind.
2. **Setup Supabase Client**: Configure connection using provided credentials.
3. **Design Screens (Stitch MCP)**:
   - Create the Dashboard with progress meters.
   - Create the Profile Setup form.
   - Create the Multimodal Logger.
4. **AI Logic Integration**: Implement the Gemini call to process meals.

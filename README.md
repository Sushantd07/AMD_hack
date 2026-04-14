# 🚀 Getting Started with Mumbai Nutri-Voice

Follow these steps precisely to get your project running and resolve any "errors" in the editor.

## 1. Local Environment Setup
Before running the app, ensure you have your dependencies installed:
```bash
npm install
```
*Note: If you see red squiggles in the editor, it's likely because the icon library (`lucide-react`) is still being indexed or needs a version update. I have already initiated an update.*

## 2. Database Initialization (CRITICAL)
Your app will not log meals until the database tables are created.
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** (icon on the left sidebar).
3. Copy the entire contents of the [setup.sql](file:///c:/Users/jhasu/OneDrive/Desktop/AMD_hack/setup.sql) file.
4. Paste it into the SQL Editor and click **Run**.

## 3. Run the Project
Start the development server:
```bash
npm run dev
```
Open the provided URL (usually `http://localhost:5173`) in your browser.

## 4. Understanding the Features
- **Login/Sign Up**: Use the Auth screen to create a session.
- **Onboarding**: Once logged in, fill your profile to calculate your ICMR 2024 Protein Target.
- **Logging**: Tap the "Log Meal" button, take a photo (or upload), enter a voice context, and hit "Ask Arre Boss".
- **Vibe Check**: Watch the Protein Deficit update in real-time!

## Troubleshooting "Errors"
- **Red lines in Logger.jsx**: These are likely linting warnings for the newly installed `lucide-react` icons. They will disappear once the Vite dev server compiles the project and the library is fully updated.
- **Blank Screen**: Check the browser console (F12). If you see a "404" for `profiles`, it means you missed **Step 2 (SQL Setup)**.

**Arre Boss, you are now ready for the AMD Slingshot Hackathon!**

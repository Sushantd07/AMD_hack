Project: Mumbai Nutri-Voice
Subtitle: Bridging the Protein Gap with Vibe-Coded AI
1. Executive Summary & Problem Statement
Mumbai's urban population is currently facing a "silent nutrition crisis." While the ICMR-NIN 2024 guidelines recommend a safe protein intake of 0.83 g/kg/day, the average Indian adult consumes only 0.6 g/kg. Existing health apps fail because they require tedious manual data entry. Mumbai Nutri-Voice solves this using "vibe coding" principles—replacing manual forms with a zero-friction Image + Voice logging loop.

2. User Profile & Dashboard Architecture
To personalize the experience, the app requires a one-time profile setup.

User Inputs: Height (H), Weight (W), Age, and Activity Level.

RDA Scientific Logic: The AI calculates the baseline using the 2024 ICMR standards.   

Daily Protein Target=W×0.83 g

Interactive Dashboard [Image 1]: The homepage features a "Mission Control" layout with:

Nutrient Progress Bars: Real-time visual tracking of Calories, Protein, Carbs, and Fats.

Daily Habit Log: A feed of today's meals with a "Healthy/Unhealthy" vibe check icon for each.

3. The Zero-Friction Logging Flow
The app uses Multimodal AI features [Image 2] to eliminate the need for typing:

Step 1: Capture [Analyze Images]: The user snaps a photo of their meal (e.g., a plate of Poha or Misal Pav).

Step 2: Context: The user adds details via voice: "Arre, just had this and a cutting chai near the station."

   

Step 3: Processing: Using Gemini Flash Lite, the app identifies the food, estimates portion sizes, and adds "hidden" items from the voice log (like sugar in the tea) in under 15 seconds.

4. The Power Feature: Protein Deficit Calculator
The Smart Calculator [Image 1] provides instant scientific reasoning formatted in LaTeX:

The Calculation Workflow:

User Weight: 70 kg

Daily Target=70×0.83=58.1 g

Current Meal Intake (e.g., 2 Vada Pavs)=10.0 g

Total Consumed Today=10.0 g

Remaining Deficit=58.1−10.0=48.1 g

Actionable Advice: The AI suggests a nearby local swap to bridge the gap, such as "Sprouts Misal" or "Egg Bhurji."

5. The Hook: "Arre Boss" AI Concierge
To drive Daily Active Users (DAU), the app uses the Generate Speech [Image 2] feature to create a personality-driven voice concierge.

The Vibe: A "Mumbaikar Buddy" who uses local slang to make health advice feel like a conversation rather than a lecture.

Voice Script Example: "Arre Boss, your protein is looking low today! If you're going to eat that Samosa, make sure to have some Dal or Chana for dinner to balance the 'vibe'. You've still got a 48.1 g gap to hit your target!"

6. Technical Implementation Blueprint
Component	Vibe Category [Image 1]	AI Integration [Image 2]	Tech Stack
Profile & RDA	Smart Calculator	Gemini Intelligence	React + TypeScript
Meal Intake	Daily Habit Log	Analyze Images	YOLOv11 + Gemini
Voice Logging	Productivity Utility	Generate Speech (STT)	OpenAI Whisper
Voice Feedback	Custom Media Player	Generate Speech (TTS)	ElevenLabs API
User Interface	Interactive Dashboard	Fast AI Responses	Tailwind CSS
7. Vibe Coding Strategy for Google Antigravity
Use Outcome-Driven Prompts to build the app logic:

Prompt 1: "Build a React Native dashboard that uses a Smart Calculator to show a user's protein deficit based on ICMR 0.83 g/kg standards after every meal log."

Prompt 2: "Integrate an Image Analysis feature that identifies Mumbai street foods and a Voice Concierge with a 'Mumbai personality' that speaks the nutritional summary."

8. Alignment with AMD Slingshot tracks
Generative AI for Everyone: Simplifies complex nutritional science for the average Mumbai resident.   

Future of Work & Productivity: Positions health as the primary driver for "Corporate Athletes" in high-stress work environments.   


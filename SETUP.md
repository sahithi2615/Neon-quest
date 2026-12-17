# NEON QUEST — Quick Setup (3-hour project plan)

## What is included
- 12 playable mini-games, each in its own JavaScript module under `js/games/`.
- Email/password signup and login; Google sign-in can be enabled in Supabase.
- Protected dashboard, per-user scores and progress stored in Supabase.
- How to Play instructions and separate Start Game action for every game.
- Neon responsive UI, CSS 3D-style hover effects, animated ambience and generated simple sound tones.
- Music and sound toggles (music starts only after a user enables it; browsers require a user gesture).

## 1. Supabase setup (about 15–25 min)
1. Create a free project at https://supabase.com/.
2. Open **Project Settings → API**. Copy **Project URL** and **anon/public key**.
3. Open `js/app.js` and replace:
   - `PASTE_YOUR_SUPABASE_PROJECT_URL`
   - `PASTE_YOUR_SUPABASE_ANON_KEY`
4. In Supabase **SQL Editor**, paste and run the complete `schema.sql`.
5. In **Authentication → Providers**, make sure Email is enabled.
6. For Google login: enable Google provider in Supabase and follow its displayed callback URL in Google Cloud Console OAuth credentials. Add your local/deployed site URLs in Supabase **Authentication → URL Configuration → Redirect URLs**.
7. Email confirmation may be enabled by default. If enabled, users must verify their email before first login.

**Security:** Only use the anon/public key in frontend code. Never put a Supabase `service_role` key in this website.

## 2. Test locally
- Open this folder in VS Code.
- Install/use the VS Code Live Server extension and click **Go Live**, or run `python -m http.server 5500` in this folder and open `http://localhost:5500`.
- Create an account and test all 12 games. Scores are saved per signed-in user.

## 3. Deploy free (Render Static Site)
1. Create a GitHub repository and upload all files/folders in this project.
2. In https://render.com/ choose **New → Static Site** and connect your repository.
3. Build command: leave blank. Publish directory: `.` (dot).
4. Deploy. Copy the public Render URL.
5. Add the deployed URL in Supabase **Authentication → URL Configuration** as Site URL and Redirect URL.
6. Test login and progress on a second browser/device.

## Game list
1. Midnight House — choice-based horror mini-story
2. Mind Bender — number guessing
3. Reaction Racer — reaction test
4. Memory Matrix — matching pairs
5. Quiz Clash — five-question quiz
6. Word Scramble — word puzzle
7. Math Sprint — arithmetic challenge
8. Tic Tac Toe — player vs computer
9. Hangman — letter guessing
10. Typing Dash — typing accuracy
11. Color Reflex — color recognition
12. Sequence Recall — memory sequence

## Important honest limitations
- The site uses animated neon/CSS 3D-style presentation, not a full 3D game engine. Full 3D worlds/characters would take much longer.
- The music is a simple synthesized ambient tone loop, not a licensed soundtrack. Browser audio requires the player to enable it.
- Free hosting/database plans have usage limits and can change; they are not guaranteed unlimited.
- Before submission, test sign-up, login, all games, score save and second-device sync.


20-LEVEL UPDATE
---------------
Each of the 12 games now has 20 selectable levels (240 levels total). Level 1 is available first; completing a level unlocks the next one. Difficulty/challenge scales by level. Per-level completion and best score are stored in the game_level_progress Supabase table for the signed-in user.

IMPORTANT DATABASE STEP:
Open Supabase SQL Editor and run the UPDATED schema.sql included in this ZIP. It creates the game_level_progress table and its Row Level Security policies. Keep your existing Supabase URL and anon/public key in js/app.js. Never put a service_role key in frontend code.

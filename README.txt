NEON QUEST — Fresh 12-game source project
Open SETUP.md first. Configure Supabase in js/app.js before login and cloud progress will work.


20-LEVEL UPDATE
---------------
Each of the 12 games now has 20 selectable levels (240 levels total). Level 1 is available first; completing a level unlocks the next one. Difficulty/challenge scales by level. Per-level completion and best score are stored in the game_level_progress Supabase table for the signed-in user.

IMPORTANT DATABASE STEP:
Open Supabase SQL Editor and run the UPDATED schema.sql included in this ZIP. It creates the game_level_progress table and its Row Level Security policies. Keep your existing Supabase URL and anon/public key in js/app.js. Never put a service_role key in frontend code.

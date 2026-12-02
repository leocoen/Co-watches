# Co&Watches
1. `npm install`  2. Crea progetto su supabase.com, esegui `supabase/schema.sql` nello SQL Editor.
3. Copia `.env.example` in `.env.local` e incolla URL e anon key (Project Settings > API).
4. Compila `src/config/site.ts` (WhatsApp, email, Instagram). 5. Foto hero: `public/hero.jpg`.
6. `npm run dev`. Deploy: Vercel, aggiungendo le stesse variabili d'ambiente.
Mai committare `.env.local` né la service role key.
## Admin
Supabase > Authentication > Users > "Add user": crea il tuo utente admin (email+password forti).
Authentication > Providers > Email: disattiva "Allow new users to sign up". Accesso: /admin

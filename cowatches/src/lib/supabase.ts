import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://localhost",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "anon");
export type Watch = { id:string; slug:string; brand:string; model:string; reference:string|null;
  year:number|null; case_size_mm:number|null; material:string|null; condition:string|null;
  box_papers:string|null; price_eur:number|null; description:string|null; photos:string[]; status:string };
export const eur = (n:number|null)=> n==null ? "Prezzo su richiesta" :
  new Intl.NumberFormat("it-IT",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);

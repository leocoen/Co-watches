import Link from "next/link";
import { supabase, eur, type Watch } from "@/lib/supabase";
import { site } from "@/config/site";
export const metadata = { title: "Collezione", description: "Orologi di lusso disponibili: Rolex, Omega, Cartier, Audemars Piguet e altri." };
type SP = { q?:string; brand?:string; sort?:string; max?:string; avail?:string };
export default async function Collezione({ searchParams }: { searchParams: Promise<SP> }) {
  const { q, brand, sort, max, avail } = await searchParams;
  let query = supabase.from("watches").select("*");
  if (brand) query = query.eq("brand", brand);
  if (avail==="1") query = query.eq("status","available");
  if (max) query = query.lte("price_eur", Number(max));
  if (q) { const s=q.replace(/[,()%]/g," "); query = query.or(`model.ilike.%${s}%,reference.ilike.%${s}%,brand.ilike.%${s}%`); }
  query = sort==="asc" ? query.order("price_eur",{ascending:true}) : sort==="desc" ? query.order("price_eur",{ascending:false}) : query.order("created_at",{ascending:false});
  const list = ((await query).data ?? []) as Watch[];
  return (<section style={{paddingTop:"7rem"}}><h2>Collezione</h2>
    <form className="filters">
      <input name="q" defaultValue={q} placeholder="Modello o referenza"/>
      <select name="brand" defaultValue={brand}><option value="">Tutti i marchi</option>{site.brands.map(b=><option key={b}>{b}</option>)}</select>
      <select name="max" defaultValue={max}><option value="">Qualsiasi prezzo</option>{[5000,10000,20000,50000].map(n=><option key={n} value={n}>Fino a {eur(n)}</option>)}</select>
      <select name="sort" defaultValue={sort}><option value="">Ultimi arrivi</option><option value="asc">Prezzo crescente</option><option value="desc">Prezzo decrescente</option></select>
      <label><input type="checkbox" name="avail" value="1" defaultChecked={avail==="1"}/> Solo disponibili</label>
      <button className="btn">FILTRA</button></form>
    {list.length===0 ? <p>Nessun orologio corrisponde alla ricerca. Modifica i filtri.</p> :
    <div className="grid">{list.map(w=><Link key={w.id} href={`/collezione/${w.slug}`} className="card">
      {w.status==="sold"&&<span className="tag">VENDUTO</span>}
      <div className="im"><div className="ph" style={{backgroundImage:`url(${w.photos?.[0]??""})`,opacity:w.status==="sold"?.5:1}}/></div>
      <div className="tx"><small className="gold">{w.brand}</small><b>{w.model}</b><small>Ref. {w.reference}</small><br/><span>{eur(w.price_eur)}</span></div></Link>)}</div>}
  </section>);
}

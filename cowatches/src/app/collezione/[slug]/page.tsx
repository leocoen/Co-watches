import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { supabase, eur, type Watch } from "@/lib/supabase";
import Gallery from "@/components/Gallery";
import { waLink } from "@/config/site";
const get = async (slug:string) => (await supabase.from("watches").select("*").eq("slug",slug).single()).data as Watch|null;
export async function generateMetadata({ params }:{params:Promise<{slug:string}>}): Promise<Metadata> {
  const w = await get((await params).slug); if(!w) return {};
  return { title:`${w.brand} ${w.model}`, description:(w.description??"").slice(0,155), openGraph:{images:w.photos?.[0]?[w.photos[0]]:[]} };
}
export default async function Scheda({ params }:{params:Promise<{slug:string}>}) {
  const w = await get((await params).slug); if(!w) notFound();
  const rows:[string,string|number|null][] = [["Marchio",w.brand],["Modello",w.model],["Referenza",w.reference],["Anno",w.year],
    ["Cassa",w.case_size_mm?`${w.case_size_mm} mm`:null],["Materiale",w.material],["Condizioni",w.condition],["Corredo",w.box_papers]];
  const ld = { "@context":"https://schema.org","@type":"Product",name:`${w.brand} ${w.model}`,brand:{"@type":"Brand",name:w.brand},image:w.photos,
    offers:{"@type":"Offer",priceCurrency:"EUR",price:w.price_eur,availability:w.status==="sold"?"https://schema.org/SoldOut":"https://schema.org/InStock"} };
  return (<section className="detail">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
    <Gallery photos={w.photos??[]} alt={`${w.brand} ${w.model}`}/>
    <div><small className="gold">{w.brand}</small><h2>{w.model}</h2>
      <p className="gold" style={{fontSize:"1.6rem"}}>{w.status==="sold"?"VENDUTO":eur(w.price_eur)}</p>
      <dl>{rows.filter(r=>r[1]).map(([k,v])=><><dt key={k}>{k}</dt><dd>{v}</dd></>)}</dl>
      <p>{w.description}</p><br/>
      <a className="btn solid" href={waLink(`Buongiorno, vorrei informazioni su ${w.brand} ${w.model} (Ref. ${w.reference ?? "n/d"}).`)}>RICHIEDI INFORMAZIONI SU WHATSAPP</a></div>
  </section>);
}

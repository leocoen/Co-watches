import Link from "next/link";
import { supabase, eur, type Watch } from "@/lib/supabase";
import { site, waLink } from "@/config/site";
export const revalidate = 60;
export const metadata = { alternates: { canonical: "/" } };
export default async function Home() {
  const { data } = await supabase.from("watches").select("*").order("created_at",{ascending:false}).limit(4);
  const latest = (data ?? []) as Watch[];
  return (<>
    <div className="hero"><h1>L&apos;eccellenza<br/>del tempo</h1>
      <p>Una selezione esclusiva di orologi, scelti per chi riconosce il valore del tempo.</p>
      <div className="cta"><Link className="btn solid" href="/collezione">SCOPRI LA COLLEZIONE</Link>
      <Link className="btn" href="/vendi">VENDI IL TUO OROLOGIO</Link></div></div>
    <section><h2>Ultimi arrivi</h2>
      {latest.length===0 ? <p>La collezione è in aggiornamento.</p> :
      <div className="grid">{latest.map(w=><Link key={w.id} href={`/collezione/${w.slug}`} className="card">
        {w.status==="sold"&&<span className="tag">VENDUTO</span>}
        <div className="im"><div className="ph" style={{backgroundImage:`url(${w.photos?.[0]??""})`}}/></div>
        <div className="tx"><small className="gold">{w.brand}</small><b>{w.model}</b><span>{eur(w.price_eur)}</span></div></Link>)}</div>}
      <p style={{marginTop:"2rem"}}><Link className="btn" href="/collezione">VEDI TUTTA LA COLLEZIONE</Link></p></section>
    <section className="alt"><h2>I marchi che trattiamo</h2>
      <div className="brands">{site.brands.map(b=><Link key={b} href={`/collezione?brand=${encodeURIComponent(b)}`}>{b}</Link>)}</div>
      <p style={{marginTop:"1.5rem",color:"var(--mut)"}}>E altri marchi prestigiosi. I marchi citati appartengono ai rispettivi titolari.</p></section>
    <section className="split"><div><h2>Acquistiamo il tuo orologio</h2>
      <p>Se vuoi vendere un orologio di lusso, descrivilo e allega qualche fotografia. Ti ricontatteremo con una valutazione.</p>
      <Link className="btn solid" href="/vendi">RICHIEDI UNA VALUTAZIONE</Link></div>
      <div><h2>Permuta e consulenza</h2>
      <p>Desideri cambiare il tuo orologio con un altro modello? Raccontaci cosa possiedi e cosa cerchi: ti aiutiamo a scegliere la soluzione migliore.</p>
      <Link className="btn" href="/permute">SCOPRI LA PERMUTA</Link></div></section>
    <section className="alt split"><div><h2>Co&amp;Watches</h2>
      <p>La passione per l&apos;orologeria, l&apos;attenzione alla qualità e un rapporto diretto con ogni cliente: è così che selezioniamo e proponiamo i nostri orologi.</p>
      <Link className="btn" href="/chi-siamo">CHI SIAMO</Link></div>
      <div className="cols"><div><h3>Vendita</h3><p>Orologi selezionati, con scheda completa e foto.</p></div>
      <div><h3>Acquisto</h3><p>Valutiamo il tuo orologio di lusso.</p></div>
      <div><h3>Permuta</h3><p>Cambia il tuo orologio con un altro modello.</p></div>
      <div><h3>Consulenza</h3><p>Ti guidiamo nella scelta, via WhatsApp o di persona.</p></div></div></section>
    <section className="center"><h2>Parliamo del tuo prossimo orologio</h2>
      <p>Scrivici su WhatsApp: rispondiamo direttamente.</p>
      <a className="btn solid" href={waLink("Buongiorno, vorrei informazioni.")}>SCRIVICI SU WHATSAPP</a></section></>);
}

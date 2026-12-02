import { site } from "@/config/site";
export const metadata = { title: "Informativa privacy", robots:{index:false} };
export default function P(){ return <section className="page"><h2>Informativa privacy</h2>
<p>Bozza da far verificare a un professionista prima della pubblicazione. Titolare del trattamento: {site.name}{site.email&&`, ${site.email}`}.</p>
<p>Raccogliamo i dati inseriti nei moduli (nome, contatti, informazioni e foto dell&apos;orologio) al solo scopo di rispondere alla richiesta. Li conserviamo per il tempo necessario e non li cediamo a terzi, salvo i fornitori tecnici (hosting e database). Puoi chiedere accesso, rettifica o cancellazione scrivendo al titolare.</p></section>; }

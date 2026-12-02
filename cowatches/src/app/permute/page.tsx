import Form from "@/components/Form";
import { waLink } from "@/config/site";
export const metadata = { title: "Permuta il tuo orologio", description: "Cambia il tuo orologio con un altro modello: permuta e consulenza." };
export default function P(){ return <section className="page"><h2>Permuta e consulenza</h2>
<p>Vuoi cambiare il tuo orologio? Dicci cosa possiedi e cosa desideri: valuteremo insieme la soluzione migliore.</p>
<p><a className="btn" href={waLink("Buongiorno, vorrei informazioni su una permuta.")}>SCRIVICI SU WHATSAPP</a></p><br/>
<Form kind="trade" photos fields={[
 {name:"ho",label:"Orologio che possiedi (marchio, modello, referenza, anno)",type:"textarea",required:true},
 {name:"voglio",label:"Orologio che desideri",type:"textarea",required:true},
 {name:"nome",label:"Nome e cognome",required:true},{name:"tel",label:"Telefono",type:"tel",required:true},{name:"email",label:"Email",type:"email"}]}/></section>; }

import Form from "@/components/Form";
import { site, waLink } from "@/config/site";
export const metadata = { title: "Contatti" };
export default function P(){ return <section className="page"><h2>Contatti</h2>
<p><a className="btn solid" href={waLink("Buongiorno, vorrei informazioni.")}>WHATSAPP</a></p>
{site.phone&&<p>Telefono: {site.phone}</p>}{site.email&&<p>Email: {site.email}</p>}
{site.instagram&&<p><a className="gold" href={`https://instagram.com/${site.instagram}`}>Instagram</a></p>}{site.address&&<p>{site.address}</p>}
<Form kind="contact" fields={[{name:"nome",label:"Nome",required:true},{name:"email",label:"Email",type:"email"},{name:"tel",label:"Telefono",type:"tel"},{name:"msg",label:"Messaggio",type:"textarea",required:true}]}/></section>; }

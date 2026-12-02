import Form from "@/components/Form";
export const metadata = { title: "Vendi il tuo orologio", description: "Valutazione gratuita del tuo orologio di lusso. Compila il modulo e ti ricontattiamo." };
export default function P(){ return <section className="page"><h2>Il tuo orologio merita la giusta valutazione</h2>
<p>Co&amp;Watches acquista orologi di lusso. Descrivi il tuo orologio e allega qualche fotografia: ti ricontatteremo con una valutazione.</p>
<Form kind="sell" photos fields={[
 {name:"marchio",label:"Marchio",required:true},{name:"modello",label:"Modello",required:true},{name:"ref",label:"Referenza"},{name:"anno",label:"Anno"},
 {name:"cond",label:"Condizioni",type:"select",options:["Nuovo / mai indossato","Ottime","Buone","Da sistemare"]},
 {name:"corredo",label:"Scatola e documenti",type:"select",options:["Completo","Solo scatola","Solo documenti","Nessuno"]},
 {name:"nome",label:"Nome e cognome",required:true},{name:"tel",label:"Telefono",type:"tel",required:true},{name:"email",label:"Email",type:"email"},
 {name:"msg",label:"Messaggio aggiuntivo",type:"textarea"}]}/></section>; }

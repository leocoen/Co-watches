"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { shrink, isImage } from "@/lib/image";
import { waLink } from "@/config/site";
export type Field = { name:string; label:string; type?:"text"|"email"|"tel"|"textarea"|"select"; options?:string[]; required?:boolean };
export default function Form({ kind, fields, photos }: { kind:"sell"|"trade"|"contact"; fields:Field[]; photos?:boolean }) {
  const [state,setState]=useState<"idle"|"busy"|"ok"|"err">("idle"); const [msg,setMsg]=useState("");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); const f=new FormData(e.currentTarget);
    if(f.get("website")) return setState("ok"); // honeypot antispam
    setState("busy");
    try{
      const urls:string[]=[];
      for(const file0 of f.getAll("photos") as File[]){ if(!file0.size) continue;
        if(file0.size>25e6||!isImage(file0)) throw new Error("Foto non valida: usa immagini sotto 25 MB.");
        const file=await shrink(file0);
        const path=`${crypto.randomUUID()}.${file.name.split(".").pop()}`;
        const up=await supabase.storage.from("requests").upload(path,file); if(up.error) throw up.error;
        urls.push(supabase.storage.from("requests").getPublicUrl(path).data.publicUrl); }
      const payload:Record<string,string>={}; fields.forEach(x=>payload[x.label]=String(f.get(x.name)??""));
      const r=await supabase.from("inquiries").insert({kind,payload,photos:urls}); if(r.error) throw r.error;
      setState("ok");
    }catch(err:any){ setMsg(err.message||"Invio non riuscito. Riprova o scrivici su WhatsApp."); setState("err"); }
  }
  if(state==="ok") return <p className="gold">Richiesta inviata. Ti risponderemo il prima possibile. <a className="btn" href={waLink("Buongiorno, ho appena inviato una richiesta dal sito.")}>SCRIVICI SU WHATSAPP</a></p>;
  return (<form onSubmit={submit} className="form">
    {fields.map(x=><label key={x.name}>{x.label}{x.required&&" *"}
      {x.type==="textarea"?<textarea name={x.name} rows={4} required={x.required}/>:
       x.type==="select"?<select name={x.name} required={x.required}><option value="">Seleziona</option>{x.options?.map(o=><option key={o}>{o}</option>)}</select>:
       <input name={x.name} type={x.type??"text"} required={x.required}/>}</label>)}
    {photos&&<label>Fotografie dell&apos;orologio<input type="file" name="photos" accept="image/*,.heic,.heif" multiple/></label>}
    <input name="website" tabIndex={-1} autoComplete="off" style={{position:"absolute",left:"-9999px"}} aria-hidden/>
    <label className="chk"><input type="checkbox" required/> Ho letto l&apos;<a href="/privacy" className="gold">informativa privacy</a> e acconsento al trattamento dei dati per rispondere alla richiesta.</label>
    {state==="err"&&<p role="alert" style={{color:"#e07a6a"}}>{msg}</p>}
    <button className="btn solid" disabled={state==="busy"}>{state==="busy"?"INVIO IN CORSO":"INVIA RICHIESTA"}</button></form>);
}

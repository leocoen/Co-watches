"use client";
import { useEffect, useState } from "react";
import { supabase, type Watch } from "@/lib/supabase";
import { shrink } from "@/lib/image";
const slugify=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const empty:Partial<Watch>={brand:"",model:"",reference:"",description:"",photos:[],status:"available"};
export default function Admin(){
  const [ok,setOk]=useState<boolean|null>(null); const [list,setList]=useState<Watch[]>([]); const [inq,setInq]=useState<any[]>([]);
  const [w,setW]=useState<Partial<Watch>>(empty); const [err,setErr]=useState(""); const [tab,setTab]=useState<"w"|"i">("w");
  const load=async()=>{ setList(((await supabase.from("watches").select("*").order("created_at",{ascending:false})).data??[]) as Watch[]);
    setInq((await supabase.from("inquiries").select("*").order("created_at",{ascending:false})).data??[]); };
  useEffect(()=>{ supabase.auth.getSession().then(({data})=>{ setOk(!!data.session); if(data.session) load(); }); },[]);
  async function login(e:React.FormEvent<HTMLFormElement>){ e.preventDefault(); const f=new FormData(e.currentTarget);
    const r=await supabase.auth.signInWithPassword({email:String(f.get("e")),password:String(f.get("p"))});
    if(r.error) return setErr("Credenziali non valide."); setOk(true); setErr(""); load(); }
  async function upload(files:FileList|null){ if(!files) return; const urls:string[]=[];
    for(const f0 of Array.from(files)){ let f:File; try{ f=await shrink(f0); }catch(e:any){ return setErr(e.message); } const p=`${crypto.randomUUID()}.${f.name.split(".").pop()}`;
      const r=await supabase.storage.from("watches").upload(p,f,{cacheControl:"31536000"}); if(r.error) return setErr(r.error.message);
      urls.push(supabase.storage.from("watches").getPublicUrl(p).data.publicUrl); }
    setW(x=>({...x,photos:[...(x.photos??[]),...urls]})); }
  async function save(e:React.FormEvent){ e.preventDefault(); setErr("");
    const row:any={...w}; delete row.created_at;
    if(!row.id) row.slug=`${slugify(`${row.brand}-${row.model}-${row.reference??""}`)}-${Math.random().toString(36).slice(2,6)}`;
    for(const k of ["year","case_size_mm","price_eur"]) row[k]=row[k]===""||row[k]==null?null:Number(row[k]);
    const r=row.id?await supabase.from("watches").update(row).eq("id",row.id):await supabase.from("watches").insert(row);
    if(r.error) return setErr(r.error.message); setW(empty); load(); }
  async function del(id:string){ if(confirm("Eliminare definitivamente questo orologio?")){ await supabase.from("watches").delete().eq("id",id); load(); } }
  async function status(id:string,s:string){ await supabase.from("watches").update({status:s}).eq("id",id); load(); }
  if(ok===null) return null;
  if(!ok) return <section className="adm"><h2>Accesso</h2><form className="form" onSubmit={login}>
    <label>Email<input name="e" type="email" required/></label><label>Password<input name="p" type="password" required/></label>
    {err&&<p role="alert">{err}</p>}<button className="btn solid">ACCEDI</button></form></section>;
  const set=(k:keyof Watch)=>({value:(w[k] as any)??"",onChange:(e:any)=>setW({...w,[k]:e.target.value})});
  return (<section className="adm"><div className="row"><button className="btn" onClick={()=>setTab("w")}>OROLOGI</button>
    <button className="btn" onClick={()=>setTab("i")}>RICHIESTE ({inq.length})</button>
    <button className="btn" onClick={async()=>{await supabase.auth.signOut();setOk(false);}}>ESCI</button></div>
  {tab==="i"?<table><tbody>{inq.map(i=><tr key={i.id}><td>{new Date(i.created_at).toLocaleString("it-IT")}<br/><b>{i.kind}</b></td>
    <td>{Object.entries(i.payload).map(([k,v])=><div key={k}><small>{k}:</small> {String(v)}</div>)}
    <div className="thumbs">{i.photos?.map((p:string)=><a key={p} href={p} target="_blank"><img src={p} alt=""/></a>)}</div></td></tr>)}</tbody></table>:<>
  <h2>{w.id?"Modifica orologio":"Nuovo orologio"}</h2>
  <form className="form" onSubmit={save}>
    <label>Marchio *<input required {...set("brand")}/></label><label>Modello *<input required {...set("model")}/></label>
    <label>Referenza<input {...set("reference")}/></label><label>Anno<input type="number" {...set("year")}/></label>
    <label>Cassa (mm)<input type="number" step="0.1" {...set("case_size_mm")}/></label><label>Materiale<input {...set("material")}/></label>
    <label>Condizioni<input {...set("condition")}/></label><label>Corredo<input {...set("box_papers")}/></label>
    <label>Prezzo (€)<input type="number" {...set("price_eur")}/></label>
    <label>Descrizione<textarea rows={5} {...set("description")}/></label>
    <label>Stato<select {...set("status")}><option value="available">Disponibile</option><option value="reserved">Riservato</option><option value="sold">Venduto</option></select></label>
    <label>Aggiungi foto<input type="file" accept="image/*,.heic,.heif" multiple onChange={e=>upload(e.target.files)}/></label>
    <div className="thumbs">{w.photos?.map(p=><img key={p} src={p} alt="" title="Clic per rimuovere" onClick={()=>setW({...w,photos:w.photos!.filter(x=>x!==p)})}/>)}</div>
    {err&&<p role="alert" style={{color:"#e07a6a"}}>{err}</p>}
    <div className="row"><button className="btn solid">SALVA</button>{w.id&&<button type="button" className="btn" onClick={()=>setW(empty)}>ANNULLA</button>}</div></form>
  <table><tbody>{list.map(x=><tr key={x.id}><td>{x.brand} {x.model}<br/><small>{x.reference}</small></td><td>{x.price_eur}€</td>
    <td><select value={x.status} onChange={e=>status(x.id,e.target.value)}><option value="available">Disponibile</option><option value="reserved">Riservato</option><option value="sold">Venduto</option></select></td>
    <td><button className="btn" onClick={()=>{setW(x);scrollTo(0,0);}}>MODIFICA</button> <button className="btn" onClick={()=>del(x.id)}>ELIMINA</button></td></tr>)}</tbody></table></>}</section>);
}

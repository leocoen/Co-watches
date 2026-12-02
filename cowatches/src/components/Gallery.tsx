"use client";
import { useEffect, useState } from "react";
export default function Gallery({ photos, alt }: { photos:string[]; alt:string }) {
  const [i,setI]=useState<number|null>(null);
  useEffect(()=>{ const k=(e:KeyboardEvent)=>{ if(i===null) return;
    if(e.key==="Escape") setI(null); if(e.key==="ArrowRight") setI((i+1)%photos.length); if(e.key==="ArrowLeft") setI((i-1+photos.length)%photos.length); };
    addEventListener("keydown",k); return ()=>removeEventListener("keydown",k); },[i,photos.length]);
  if(!photos.length) return <div className="ph" style={{aspectRatio:"4/5",background:"#1a1914"}}/>;
  return (<><div className="gal">{photos.map((p,n)=><button key={p} onClick={()=>setI(n)} aria-label={`Ingrandisci foto ${n+1}`}>
    <img src={p} alt={`${alt} foto ${n+1}`} loading={n?"lazy":"eager"}/></button>)}</div>
    {i!==null&&<div className="lb" onClick={()=>setI(null)} role="dialog" aria-modal="true">
      <img src={photos[i]} alt={`${alt} foto ${i+1}`}/>
      {photos.length>1&&<><button className="lbn l" onClick={e=>{e.stopPropagation();setI((i-1+photos.length)%photos.length);}} aria-label="Precedente">‹</button>
      <button className="lbn r" onClick={e=>{e.stopPropagation();setI((i+1)%photos.length);}} aria-label="Successiva">›</button></>}
      <button className="lbx" aria-label="Chiudi">×</button></div>}</>);
}

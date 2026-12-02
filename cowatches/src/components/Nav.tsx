"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const links:[string,string][]=[["/collezione","Collezione"],["/vendi","Vendi"],["/permute","Permute"],["/chi-siamo","Chi siamo"],["/contatti","Contatti"]];
export default function Nav(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{ document.body.style.overflow=open?"hidden":""; },[open]);
  return (<header className="nav"><Link href="/" className="logo" onClick={()=>setOpen(false)}>Co<i>&amp;</i>Watches</Link>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button>
    <nav className={open?"open":""}>{links.map(([h,l])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{l}</Link>)}</nav></header>);
}

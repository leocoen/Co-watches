"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function ScrollFx(){
  const path = usePathname();
  useEffect(()=>{
    const els = Array.from(document.querySelectorAll("main section")) as HTMLElement[];
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }),{threshold:.12});
    els.forEach(el=>{ if(el.getBoundingClientRect().top>innerHeight*.9){ el.classList.add("rv"); io.observe(el); } });
    return ()=>io.disconnect();
  },[path]);
  return null;
}

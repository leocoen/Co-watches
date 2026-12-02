import { site } from "@/config/site"; import { supabase } from "@/lib/supabase";
export default async function sitemap(){
  const { data } = await supabase.from("watches").select("slug,created_at");
  const pages=["","/collezione","/vendi","/permute","/chi-siamo","/contatti"].map(p=>({url:site.url+p}));
  return [...pages, ...(data??[]).map(w=>({url:`${site.url}/collezione/${w.slug}`,lastModified:w.created_at}))]; }

// Prepara le foto nel browser prima dell'upload: converte HEIC in JPG e ridimensiona (max 2000px).
const isHeic = (f: File) => /hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name);
export const isImage = (f: File) => f.type.startsWith("image/") || isHeic(f);

export async function shrink(file: File, max = 2000): Promise<File> {
  let src: Blob = file;
  if (isHeic(file)) {
    try {
      const { default: heic2any } = await import("heic2any");
      const out = await heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 });
      src = Array.isArray(out) ? out[0] : out;
    } catch {
      throw new Error(`Non riesco a convertire "${file.name}". Esportala in JPG e riprova.`);
    }
  }
  const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
  try {
    const bmp = await createImageBitmap(src);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>(r => c.toBlob(r, "image/jpeg", 0.85));
    if (blob) return new File([blob], name, { type: "image/jpeg" });
  } catch { /* usa il file così com'è */ }
  if (isHeic(file)) return new File([src], name, { type: "image/jpeg" });
  return file;
}

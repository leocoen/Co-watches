// UNICO PUNTO DI CONFIGURAZIONE: compila i campi vuoti.
export const site = {
  name: "Co&Watches",
  url: "https://www.example.com",          // dominio definitivo
  whatsapp: "393337854317",   // alternativo: 393480816869
  phone: "348 081 6869", email: "leonardocoen19@gmail.com", instagram: "coenlucio", address: "",
  brands: ["Rolex","Omega","Cartier","Audemars Piguet","Panerai","Bulgari","IWC"],
};
export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

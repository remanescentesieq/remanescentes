/* =========================================================
   CONFIGURAÇÕES DO SITE — edite só aqui
   ========================================================= */
window.SITE = {
  nome: "Remanescentes",
  igreja: "Igreja do Evangelho Quadrangular · Água Branca · Contagem/MG",
  reuniao: "Reunião de homens todo 2º sábado do mês, às 19h30",

  // WhatsApp: só números, com 55 + DDD (mesmo número do esboço no Lovable)
  whatsapp: "5531975149076",
  whatsappMensagem: "Olá! Vim pelo site dos Remanescentes e gostaria de conhecer mais sobre o ministério.",

  // RASTREIO: de onde a pessoa veio. Use no link: ...remanescentes/?origem=instagram
  // (também aceita ?utm_source=instagram). Nome que aparece na mensagem do WhatsApp:
  origens: {
    instagram: "Instagram", instagram_bio: "Instagram", instagram_stories: "Stories do Instagram", instagram_anuncio: "anúncio do Instagram",
    facebook: "Facebook", facebook_anuncio: "anúncio do Facebook",
    whatsapp: "WhatsApp", whatsapp_grupo: "grupo do WhatsApp", status: "Status do WhatsApp",
    google: "Google", google_anuncio: "anúncio do Google", youtube: "YouTube", tiktok: "TikTok",
    qrcode: "QR Code", cartaz: "cartaz", panfleto: "panfleto", igreja: "convite na igreja", app: "app"
  },
  // mensagem automática quando sabemos a origem ({origem} vira o nome acima)
  whatsappMensagemOrigem: "Olá! Vim pelo {origem} e gostaria de conhecer mais sobre o ministério Remanescentes.",

  // Instagram do grupo
  instagram: "https://www.instagram.com/remanescentes.ieq/",
  instagramArroba: "@remanescentes.ieq",

  // PIX da página Contribuir
  pix: {
    chave: "(31) 99789-9906",
    tipo: "Celular",
    titular: "Elias Evangelista da Silva",
    banco: "Banco Cora",
    copiaECola: "00020126580014br.gov.bcb.pix0136ef8677f9-6110-424d-85b7-49aa33efeb9a5204000053039865802BR5925ELIAS EVANGELISTA DA SILV6008CONTAGEM622605227l0ExnmB8q2BNlAo3Jz0Jn6304F1FB"
  },

  // Endereço para o botão "Como chegar" (Google Maps)
  mapa: "https://www.google.com/maps/search/?api=1&query=Igreja+Quadrangular+%C3%81gua+Branca+Contagem+MG"
};

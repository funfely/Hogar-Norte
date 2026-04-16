const links = {
  whatsapp:
    "https://wa.me/5491125859127?text=Hola%20Hogar%20Norte%2C%20quiero%20consultar%20por%20un%20servicio.",
  instagram:
    "https://www.instagram.com/hogarnortesoluciones?igsh=ODUzbDRwOTh6a2Mx&utm_source=qr"
};

const socialLinks = document.querySelectorAll("[data-social]");

socialLinks.forEach((link) => {
  const social = link.getAttribute("data-social");
  const href = social ? links[social] : null;

  if (href) {
    link.href = href;
  }
});

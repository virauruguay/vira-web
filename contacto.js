window.VIRA = {
  numero: "59899002974",
  abrirWhatsApp(texto) {
    const n = /^\d{8,15}$/.test(this.numero) ? this.numero : "";
    window.open((n ? "https://wa.me/" + n : "https://wa.me/") + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
  }
};

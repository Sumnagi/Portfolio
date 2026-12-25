
const DESTINO = "hyekkj@gmail.com";

document.getElementById("form-contato").addEventListener("submit", (e) => {
  e.preventDefault();
  const { nome, mensagem } = Object.fromEntries(new FormData(e.target));
  const assunto = encodeURIComponent(`Contato pelo portfólio: ${nome}`);
  window.location.href = `mailto:${DESTINO}?subject=${assunto}&body=${encodeURIComponent(mensagem)}`;
  document.getElementById("status").textContent =
    "Finalize o envio no seu aplicativo de e-mail.";
});

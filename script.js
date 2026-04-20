//BOTAO INTERATIVO 

const botao = document.getElementById("botao");

botao.addEventListener("click", () => {
  botao.innerText = "Esse portfólio é o meu primeiro projeto completo ✨";
});

//FORMULARIO DE EMAIL

// pega elementos

const form = document.getElementById("caixaEmail");
const msg = document.getElementById("msg");

// função da janelinha
function mostrarMsg(texto) {
  msg.textContent = texto;   
  msg.style.opacity = "1";   

  setTimeout(() => {
    msg.style.opacity = "0"; 
  }, 3000);
}

// quando enviar 

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    mostrarMsg("Preencha todos os campos!");
    return;
  }

  if (!email.includes("@")) {
    mostrarMsg("Email inválido!");
    return;
  }

  mostrarMsg("♡ Mensagem enviada ♡");
  form.reset(); // 
});

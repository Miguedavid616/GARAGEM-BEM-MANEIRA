const form = document.querySelector(".formulario-contato");

if (form) {
form.onsubmit = function() {
    const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
      const mensagem = document.getElementById("mensagem").value;

  const regexnome = /^[a-zà-ÿ\s]{2,50}$/;
    const regexemail = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

if (!regexnome.test(nome)) {
      alert("nome invalido! digite apenas letras.");
    return false;
  }

    if (!regexemail.test(email)) {
    alert("email invalido! coloque um endereco certo.");
      return false;
    }

  if (mensagem.length < 10) {
      alert("a mensagem nao pode ser muito curta.");
    return false;
  }

    alert("obrigado " + nome + "! sua mensagem foi enviada para a garagem autodrive.");
  form.reset();
  return false;
};
}

const cartoes = document.querySelectorAll(".cartao-carro");

cartoes.forEach(function(cartao) {
    cartao.onclick = function() {
  const carro = cartao.querySelector(".nome-carro").textContent;
      alert("voce clicou no carro: " + carro.toLowerCase());
    };
});
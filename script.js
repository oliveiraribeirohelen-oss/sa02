// Seleciona a caixa
const caixa = document.querySelector("#caixa-magica");

// Tamanho inicial
let tamanho = 300;

// Evento do teclado
document.addEventListener("keydown", function(event){

  // Mostra a última tecla pressionada
  caixa.innerText = event.key;

  // R = vermelho
  if(event.key === "r" || event.key === "R"){
    caixa.style.backgroundColor = "red";
    caixa.style.color = "white";
  }

  // B = azul
  if(event.key === "b" || event.key === "B"){
    caixa.style.backgroundColor = "blue";
    caixa.style.color = "white";
  }

  // G = verde
  if(event.key === "g" || event.key === "G"){
    caixa.style.backgroundColor = "green";
    caixa.style.color = "white";
  }

  // Enter aumenta
  if(event.key === "Enter"){
    tamanho += 50;

    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";

    caixa.innerText = "Aumentou!";
  }

  // Shift diminui
  if(event.key === "Shift"){
    tamanho -= 50;

    // Limite mínimo
    if(tamanho < 100){
      tamanho = 100;
    }

    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";

    caixa.innerText = "Diminuiu!";
  }

  // Backspace apaga texto
  if(event.key === "Backspace"){
    caixa.innerText = "";
  }

  // Qualquer tecla deixa branco
  if(event.key.length === 1){
    caixa.style.backgroundColor = "white";
    caixa.style.color = "black";
  }

});
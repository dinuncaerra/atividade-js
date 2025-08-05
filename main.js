// Jogo: Clique no Quadrado!
// Simples, direto, e levemente irritante.

let pontos = 0;

// Criação do placar
const placar = document.createElement("div");
placar.textContent = "Pontos: 0";
placar.style.fontSize = "24px";
placar.style.marginBottom = "20px";
document.body.appendChild(placar);

// Criação da área de jogo
const area = document.createElement("div");
area.style.position = "relative";
area.style.width = "80vw";
area.style.height = "60vh";
area.style.margin = "0 auto";
area.style.border = "3px dashed #333";
area.style.background = "#f0f0f0";
document.body.appendChild(area);

// Criação do quadrado
const quadrado = document.createElement("div");
quadrado.style.width = "50px";
quadrado.style.height = "50px";
quadrado.style.backgroundColor = "#ff5722";
quadrado.style.position = "absolute";
quadrado.style.cursor = "pointer";
area.appendChild(quadrado);

// Função para mover o quadrado
function moverQuadrado() {
  const maxX = area.clientWidth - 50;
  const maxY = area.clientHeight - 50;
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);
  quadrado.style.left = `${x}px`;
  quadrado.style.top = `${y}px`;
}

// Atualiza placar
function atualizarPlacar() {
  placar.textContent = `Pontos: ${pontos}`;
}

// Clique no quadrado = ponto!
quadrado.addEventListener("click", () => {
  pontos++;
  atualizarPlacar();
  moverQuadrado();
});

// Quadrado escapa de vez em quando pra zoar
setInterval(() => {
  moverQuadrado();
}, 1200);

// Primeira posição aleatória
moverQuadrado();

// Aviso engraçado no console
console.log("🚨 Dica: clique no quadrado antes que ele fuja. Boa sorte, campeão.");

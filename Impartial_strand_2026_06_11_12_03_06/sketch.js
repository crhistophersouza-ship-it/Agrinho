
let fazendeiroX;
let fazendeiroY = 330;
let itens = [];
let pontuacao = 0;
let tempo = 30; // 30 segundos de jogo
let jogoAcabou = false;

function setup() {
  createCanvas(600, 400);
  fazendeiroX = width / 2;
}

function draw() {
  // 1. Cenário da Fazenda (Céu e Gramado)
  background(135, 206, 235); // Céu azul
  fill(34, 139, 34); // Gramado verde
  rect(0, 320, width, 80);
  
  // Sol
  fill(255, 223, 0);
  ellipse(50, 50, 60, 60);

  if (!jogoAcabou) {
    // 2. Movimentação do Fazendeiro (Setas Esquerda/Direita ou Mouse)
    fazendeiroX = mouseX;
    fazendeiroX = constrain(fazendeiroX, 30, width - 30); // Não deixa sair da tela

    // Desenha o Fazendeiro (Representado por um boneco com chapéu)
    desenharFazendeiro(fazendeiroX, fazendeiroY);

    // 3. Mecânica dos Itens caindo
    if (frameCount % 40 === 0) {
      // Cria um item novo a cada 40 frames
      let tipos = ['maca', 'cenoura', 'poluicao'];
      let tipoSorteado = random(tipos);
      itens.push({
        x: random(20, width - 20),
        y: 0,
        tipo: tipoSorteado,
        velocidade: random(3, 6)
      });
    }

    // Atualiza e desenha os itens
    for (let i = itens.length - 1; i >= 0; i--) {
      itens[i].y += itens[i].velocidade;
      desenharItem(itens[i]);

      // Verifica colisão com o fazendeiro
      if (itens[i].y >= fazendeiroY - 20 && itens[i].y <= fazendeiroY + 20 &&
          itens[i].x >= fazendeiroX - 25 && itens[i].x <= fazendeiroX + 25) {
        
        // Se pegar comida boa, ganha pontos. Se pegar poluição, perde.
        if (itens[i].tipo === 'maca' || itens[i].tipo === 'cenoura') {
          pontuacao += 10;
        } else if (itens[i].tipo === 'poluicao') {
          pontuacao = max(0, pontuacao - 15); // Não deixa a pontuação ser negativa
        }
        itens.splice(i, 1); // Remove o item coletado
        continue;
      }

      // Remove itens que saíram da tela
      if (itens[i].y > height) {
        itens.splice(i, 1);
      }
    }

    // 4. Temporizador
    if (frameCount % 60 === 0 && tempo > 0) {
      tempo--;
    }
    if (tempo === 0) {
      jogoAcabou = true;
    }

    // Interface de Texto (Placar)
    fill(0);
    textSize(18);
    textStyle(BOLD);
    text("Pontos: " + pontuacao, 20, 110);
    text("Tempo: " + tempo + "s", 20, 140);
    
    // Instruções explicativas do Agrinho
    textSize(12);
    textStyle(NORMAL);
    fill(50);
    text("Missão Agrinho: Colete alimentos saudáveis e evite a poluição!", 190, 30);

  } else {
    // 5. Tela de Fim de Jogo
    telaFinal();
  }
}

// Função auxiliar para desenhar o fazendeiro
function desenharFazendeiro(x, y) {
  // Corpo/Roupa
  fill(0, 102, 204);
  rect(x - 15, y, 30, 40, 5);
  // Cabeça
  fill(255, 224, 189);
  ellipse(x, y - 10, 25, 25);
  // Chapéu de palha do Agrinho
  fill(210, 180, 140);
  triangle(x - 25, y - 18, x, y - 35, x + 25, y - 18);
  rect(x - 20, y - 20, 40, 5);
}

// Função auxiliar para desenhar os itens da colheita
function desenharItem(item) {
  if (item.tipo === 'maca') {
    fill(220, 20, 60); // Vermelho
    ellipse(item.x, item.y, 20, 20);
    fill(34, 139, 34); // Folhinha
    rect(item.x - 2, item.y - 14, 4, 5);
  } else if (item.tipo === 'cenoura') {
    fill(255, 140, 0); // Laranja
    triangle(item.x - 10, item.y - 10, item.x + 10, item.y - 10, item.x, item.y + 10);
  } else if (item.tipo === 'poluicao') {
    fill(105, 105, 105); // Nuvem cinza de poluição/agrotóxico proibido
    ellipse(item.x, item.y, 25, 18);
    ellipse(item.x - 8, item.y + 2, 15, 15);
    ellipse(item.x + 8, item.y + 2, 15, 15);
  }
}

// Tela de encerramento com mensagem educativa
function telaFinal() {
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);
  
  fill(255);
  textAlign(CENTER);
  textSize(32);
  text("Colheita Finalizada!", width / 2, height / 2 - 40);
  
  textSize(22);
  fill(144, 238, 144);
  text("Sua pontuação sustentável: " + pontuacao, width / 2, height / 2);
  
  textSize(14);
  fill(255);
  text("O Agrinho lembra: Cultivar com respeito à natureza protege o nosso futuro!", width / 2, height / 2 + 50);
  text("Clique na tela para jogar novamente", width / 2, height / 2 + 90);
}

// Reiniciar o jogo ao clicar
function mousePressed() {
  if (jogoAcabou) {
    pontuacao = 0;
    tempo = 30;
    itens = [];
    jogoAcabou = false;
    textAlign(LEFT); // Reseta o alinhamento do texto padrão
  }
}
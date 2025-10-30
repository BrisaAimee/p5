// Partículas que siguen al mouse y rebotan en los bordes

// Array donde guardamos todas las partículas
let particulas = [];

function setup() {
  // Crea el lienzo del tamaño de la ventana
  createCanvas(windowWidth, windowHeight);
  noStroke(); // sin borde

  // Crear varias partículas con propiedades al azar
  for (let i = 0; i < 70; i++) {
    particulas.push({
      x: random(width),   // posición X inicial
      y: random(height),  // posición Y inicial
      vx: random(-1, 1),  // velocidad inicial en X
      vy: random(-1, 1),  // velocidad inicial en Y
      tam: random(5, 10), // tamaño
      color: color(random(150,255), random(150,255), random(255)) // color
    });
  }
}

function draw() {
  // Fondo oscuro con transparencia (para dejar una estela)
  background(10, 10, 20, 30);

  // Recorremos cada partícula
  for (let p of particulas) {

    // Movimiento base: acercarse lentamente al mouse
    p.x += (mouseX - p.x) * 0.01 + p.vx;
    p.y += (mouseY - p.y) * 0.01 + p.vy;

    // Dibujamos la partícula
    fill(p.color);
    circle(p.x, p.y, p.tam);
  }
}

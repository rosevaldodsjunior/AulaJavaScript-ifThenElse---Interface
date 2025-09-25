// Função para LIGAR a lâmpada
function ligarLampada() {
    const lampada = document.getElementById('lampada');
    lampada.src = 'img/ligada.jpg';
    lampada.alt = 'Lâmpada ligada';
}

// Função para DESLIGAR a lâmpada
function desligarLampada() {
    const lampada = document.getElementById('lampada');
    lampada.src = 'img/desligada.jpg';
    lampada.alt = 'Lâmpada desligada';
}
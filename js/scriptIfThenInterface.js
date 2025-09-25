function executarTeste() {
    var numero1 = document.getElementById("inputNumero1").value;
    var numero2 = document.getElementById("inputNumero2").value;

    if (numero1 > numero2) {
        document.getElementById("mensagem").textContent = "Numero 1: " + numero1;
    } else {
        document.getElementById("mensagem").textContent = "Numero 2: " + numero2;
    }
}

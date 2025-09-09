let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

function jugar() {
    let intento = Number(document.getElementById("intento").value);
    intentos++;
    if (intento === numeroSecreto) {
        document.getElementById("mensaje").innerText = "¡Felicidades, acertaste en " + intentos + " intentos!";
    } else if (intento < numeroSecreto) {
        document.getElementById("mensaje").innerText = "Demasiado bajo. Intenta de nuevo.";
    } else if (intento > numeroSecreto) {
        document.getElementById("mensaje").innerText = "Demasiado alto. Intenta de nuevo.";
    }
}

const n1 = document.getElementById("num1");
const n2 = document.getElementById("num2");
const oper = document.getElementById("operacion");
const res = document.getElementById("resultado");
const btn = document.getElementById("btn-calcular");
function calcular() {
    const a = parseFloat(n1.value) || 0;
    const b = parseFloat(n2.value) || 0;
    const op = oper.value;
    let salida;

    switch (op) {
        case "sumar":
            salida = a + b;
            break;
        case "restar":
            salida = a - b;
            break;
        case "multiplicar":
            salida = a * b;
            break;
        case "dividir":
            if (b === 0) {
                salida = "Error: división entre 0";
            } else {
                salida = a / b;
            }
            break;
        default:
            salida = "Operación no válida";
    }

    res.textContent = salida;
}
btn.addEventListener("click", calcular);
[n1, n2].forEach(input => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") calcular();
    });
});

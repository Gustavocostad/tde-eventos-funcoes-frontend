function somar() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(Number(num1)) || isNaN(Number(num2)) || num1 === '' || num2 === '') {
        alert("Digite valores válidos");
        return;
    }

    const soma = Number(num1) + Number(num2);

    resultado.textContent = "Resultado: " + soma;
}

function subtrair() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(Number(num1)) || isNaN(Number(num2)) || num1 === '' || num2 === '') {
        alert("Digite valores válidos");
        return;
    }

    const subtracao = Number(num1) - Number(num2);

    resultado.textContent = "Resultado: " + subtracao;
}

function multiplicar() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(Number(num1)) || isNaN(Number(num2)) || num1 === '' || num2 === '') {
        alert("Digite valores válidos");
        return;
    }

    const multiplicacao = Number(num1) * Number(num2);

    resultado.textContent = "Resultado: " + multiplicacao;
}

function dividir() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(Number(num1)) || isNaN(Number(num2)) || num1 === '' || num2 === '') {
        alert("Digite valores válidos");
        return;
    }

    if (Number(num2) === 0) {
        alert("Não é possível dividir por zero.");
        return;
    }

    const divisao = Number(num1) / Number(num2);

    resultado.textContent = "Resultado: " + divisao;
}

function limparCalculadora() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('resultado').textContent = 'Resultado: ';
}

function validarAP1() {
    const ap1 = document.getElementById('ap1').value;

    if (isNaN(Number(ap1)) || ap1 === '' || Number(ap1) < 0 || Number(ap1) > 2) {
        alert("AP1 deve estar entre 0 e 2");
        document.getElementById('ap1').value = '';
        return;
    }
}

function validarAP2() {
    const ap2 = document.getElementById('ap2').value;

    if (isNaN(Number(ap2)) || ap2 === '' || Number(ap2) < 0 || Number(ap2) > 3) {
        alert("AP2 deve estar entre 0 e 3");
        document.getElementById('ap2').value = '';
        return;
    }
}

function validarAS() {
    const as = document.getElementById('as').value;

    if (isNaN(Number(as)) || as === '' || Number(as) < 0 || Number(as) > 5) {
        alert("AS deve estar entre 0 e 5");
        document.getElementById('as').value = '';
        return;
    }
}

function calcularNota() {
    const ap1 = document.getElementById('ap1').value;
    const ap2 = document.getElementById('ap2').value;
    const as = document.getElementById('as').value;
    const resultado = document.getElementById('resultado');

    if (
        isNaN(Number(ap1)) || ap1 === '' ||
        isNaN(Number(ap2)) || ap2 === '' ||
        isNaN(Number(as)) || as === ''
    ) {
        alert("Digite valores válidos");
        return;
    }

    if (Number(ap1) < 0 || Number(ap1) > 2) {
        alert("AP1 deve estar entre 0 e 2");
        return;
    }

    if (Number(ap2) < 0 || Number(ap2) > 3) {
        alert("AP2 deve estar entre 0 e 3");
        return;
    }

    if (Number(as) < 0 || Number(as) > 5) {
        alert("AS deve estar entre 0 e 5");
        return;
    }

    const notaFinal = Number(ap1) + Number(ap2) + Number(as);

    if (notaFinal >= 6) {
        resultado.className = "alert alert-success mt-3";
        resultado.textContent = "Nota " + notaFinal.toFixed(1) + ". Aprovado. Parabéns.";
    } else {
        resultado.className = "alert alert-danger mt-3";
        resultado.textContent = "Nota " + notaFinal.toFixed(1) + ". Reprovado. Reforce seus estudos para realização da AF.";
    }
}

function limpar() {
    document.getElementById('ap1').value = '';
    document.getElementById('ap2').value = '';
    document.getElementById('as').value = '';
    document.getElementById('resultado').textContent = '';
    document.getElementById('resultado').className = '';
}
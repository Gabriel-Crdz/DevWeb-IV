function verificarVariacao(leituras) {

    const alerta = document.getElementById("alerta_variacao");

    alerta.innerText = "";

    if (leituras.length < 2) {
        return;
    }

    const ultima = leituras[leituras.length - 1];
    const anterior = leituras[leituras.length - 2];

    const diferenca = Math.abs(Number(ultima.velocidade_ms) - Number(anterior.velocidade_ms));

    if (diferenca > 1) { 
        alerta.innerText =`Atenção: variação de ${diferenca.toFixed(2)} m/s entre as últimas medições.`;
    }
}


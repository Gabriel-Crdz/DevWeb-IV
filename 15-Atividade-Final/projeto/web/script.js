function classificarVelocidade(velocidade) {

    if (velocidade < 0.5) {
        return {
            status: "Baixa",
            mensagem: "Objeto deslocando-se lentamente.",
            cor: "blue"
        };
    }

    if (velocidade <= 2) {
        return {
            status: "Normal",
            mensagem: "Velocidade dentro do limite estabelecido.",
            cor: "green"
        };
    }

    if (velocidade <= 3) {
        return {
            status: "Atenção",
            mensagem: "Velocidade acima do limite recomendado.",
            cor: "orange"
        };
    }

    return {
        status: "Crítico",
        mensagem: "Velocidade muito acima do limite estabelecido.",
        cor: "red"
    };
}

function gerarRelatorio(velocidades, tempos) {

    const total = velocidades.length;

    const media = velocidades.reduce((soma, valor) => soma + valor, 0) / total;

    const maxima = Math.max(...velocidades);
    const minima = Math.min(...velocidades);

    const tempoMedio = tempos.reduce((soma, valor) => soma + valor, 0) / total;

    const acimaLimite = velocidades.filter(velocidade => velocidade > 2).length;

    const percentual = (acimaLimite / total) * 100;

    /* Desvio padrão amostral */
    const variancia = total > 1 ? velocidades.reduce((soma, valor) => soma + (valor - media) ** 2, 0) / (total - 1): null;

    const desvioPadrao = variancia !== null? Math.sqrt(variancia): null;

    document.getElementById("total").innerText = total;
    document.getElementById("media").innerText =media.toFixed(2);
    document.getElementById("maxima").innerText = maxima.toFixed(2);
    document.getElementById("minima").innerText = minima.toFixed(2);

    document.getElementById("tempo_medio").innerText = tempoMedio.toFixed(2);

    document.getElementById("acima_limite").innerText =acimaLimite;

    document.getElementById("percentual").innerText = percentual.toFixed(2) + "%";

    document.getElementById("desvio_padrao").innerText= desvioPadrao !== null ? desvioPadrao.toFixed(2): "N/A";
}

function buscarDados() {
    
    const velocidades = [];
    const tempos = [];

    fetch('ler.php')
        .then(resposta => resposta.json())
        .then(dados => {
            if (dados) {
                const listaDeChaves = Object.keys(dados);
                const ultimaChave = listaDeChaves[listaDeChaves.length - 1];
                const ultimaLeitura = dados[ultimaChave];

                document.getElementById("temp").innerText = ultimaLeitura.tempo;
                document.getElementById("dist").innerText = ultimaLeitura.distancia;
                document.getElementById("vel_ms").innerText = ultimaLeitura.velocidade_ms;
            
        const classificacao = classificarVelocidade(Number(ultimaLeitura.velocidade_ms));
        const status = document.getElementById("status");

        status.innerText = classificacao.status;
        status.style.color = classificacao.cor;
        
        document.getElementById("mensagem").innerText =classificacao.mensagem;

        const listaHtml = document.getElementById("historico");
        listaHtml.innerHTML = ""; 
                
        listaDeChaves.forEach(chave => {
                const item = dados[chave];
                velocidades.push(Number(item.velocidade_ms));
                tempos.push(Number(item.tempo));

                 listaHtml.innerHTML += `
                    <li>
                        Tempo: ${Number(item.tempo).toFixed(2)} s |
                        Distância: ${Number(item.distancia).toFixed(2)} m |
                        Velocidade: ${Number(item.velocidade_ms).toFixed(2)} m/s |
                        <span style="color: ${classificacao.cor}">
                            ${classificacao.status}
                        </span>
                    </li>`;
            });

        gerarRelatorio(velocidades, tempos);
        
    }});
}

buscarDados();
setInterval(buscarDados, 5000);

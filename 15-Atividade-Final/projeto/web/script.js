const CONDICOES = {
    "Escuro": {
        status: "Escuro",
        mensagem: "Ambiente escuro.",
        cor: "red"
    },
    "Penumbra": {
        status: "Penumbra",
        mensagem: "Ambiente com pouca luz.",
        cor: "orange"
    },
    "Claro": {
        status: "Claro",
        mensagem: "Ambiente bem iluminado.",
        cor: "green"
    },
    "Muito claro": {
        status: "Muito claro",
        mensagem: "Luminosidade muito alta.",
        cor: "red"
    }
};

function classificarCondicao(cond) {
    const nome = String(cond).replace(/_/g, " ").trim();
    return CONDICOES[nome] || {
        status: nome || "Desconhecida",
        mensagem: "Condição não reconhecida.",
        cor: "gray"
    };
}

function verificarVariacao(luxAtual, luxAnterior) {

    const alerta = document.getElementById("alerta_variacao");
    alerta.innerText = "";

    if (luxAnterior === null || luxAnterior <= 0) { return;}

    const diferenca = luxAtual - luxAnterior;
    const variacao = (diferenca / luxAnterior) * 100;

    /* Variação brusca: pelo menos 50% e 20 lux de diferença */
    if (Math.abs(variacao) >= 50 && Math.abs(diferenca) >= 20) {
        const sinal = variacao > 0 ? "+" : "";
        alerta.innerText = `Variação brusca de luminosidade: ${luxAnterior.toFixed(1)} → ${luxAtual.toFixed(1)} lux (${sinal}${variacao.toFixed(0)}%)`;
    }
}

function gerarRelatorio(luxes, pcts, conds, leds) {
    const total = luxes.length;
    const media = luxes.reduce((soma, valor) => soma + valor, 0) / total;

    const maxima = Math.max(...luxes);
    const minima = Math.min(...luxes);

    const pctMedio = pcts.reduce((soma, valor) => soma + valor, 0) / total;
    const ledLigado = leds.filter(led => led === 1).length;

    const percentual = (ledLigado / total) * 100;

    /* Desvio padrão amostral */
    const variancia = total > 1 ? luxes.reduce((soma, valor) => soma + (valor - media) ** 2, 0) / (total - 1) : null;
    const desvioPadrao = variancia !== null ? Math.sqrt(variancia) : null;

    /* Contagem por condição */
    const contagem = { "Escuro": 0, "Penumbra": 0, "Claro": 0, "Muito claro": 0 };
    conds.forEach(cond => {
        const nome = String(cond).replace(/_/g, " ").trim();
        if (nome in contagem) {
            contagem[nome]++;
        }
    });

    const formatarContagem = qtd => `${qtd} (${((qtd / total) * 100).toFixed(1)}%)`;

    document.getElementById("total").innerText = total;
    document.getElementById("media").innerText = media.toFixed(1);
    document.getElementById("maxima").innerText = maxima.toFixed(1);
    document.getElementById("minima").innerText = minima.toFixed(1);
    document.getElementById("pct_media").innerText = pctMedio.toFixed(1);
    document.getElementById("desvio_padrao").innerText = desvioPadrao !== null ? desvioPadrao.toFixed(1) : "N/A";
    document.getElementById("led_ligado").innerText = ledLigado;
    document.getElementById("percentual").innerText = percentual.toFixed(1);

    document.getElementById("n_escuro").innerText = formatarContagem(contagem["Escuro"]);
    document.getElementById("n_penumbra").innerText = formatarContagem(contagem["Penumbra"]);
    document.getElementById("n_claro").innerText = formatarContagem(contagem["Claro"]);
    document.getElementById("n_muito_claro").innerText = formatarContagem(contagem["Muito claro"]);
}

function buscarDados() {

    const luxes = [];
    const pcts = [];
    const conds = [];
    const leds = [];

    fetch('ler.php')
        .then(resposta => resposta.json())
        .then(dados => {
            if (dados) {
                const listaDeChaves = Object.keys(dados);
                const ultimaChave = listaDeChaves[listaDeChaves.length - 1];
                const ultimaLeitura = dados[ultimaChave];

                const luxAtual = Number(ultimaLeitura.lux);
                const ledAtual = Number(ultimaLeitura.led);

                document.getElementById("lux").innerText = luxAtual.toFixed(1);
                document.getElementById("pct").innerText = Number(ultimaLeitura.pct).toFixed(1);

                const ledEl = document.getElementById("led");
                ledEl.innerText = ledAtual === 1 ? "Ligado" : "Desligado";
                ledEl.style.color = ledAtual === 1 ? "orange" : "gray";

                const classificacao = classificarCondicao(ultimaLeitura.cond);
                const status = document.getElementById("status");
                status.innerText = classificacao.status;
                status.style.color = classificacao.cor;

                document.getElementById("mensagem").innerText = classificacao.mensagem + (ledAtual === 1 ? " Iluminação artificial ligada." : " Iluminação artificial desligada.");

                /* Variação em relação à leitura anterior */
                const chaveAnterior = listaDeChaves[listaDeChaves.length - 2];
                const luxAnterior = chaveAnterior ? Number(dados[chaveAnterior].lux) : null;
                verificarVariacao(luxAtual, luxAnterior);

                let historicoHtml = "";

                listaDeChaves.forEach(chave => {
                    const item = dados[chave];
                    const luxItem = Number(item.lux);
                    const pctItem = Number(item.pct);
                    const ledItem = Number(item.led);
                    const classItem = classificarCondicao(item.cond);

                    luxes.push(luxItem);
                    pcts.push(pctItem);
                    conds.push(item.cond);
                    leds.push(ledItem);

                    historicoHtml += `<li>
                        Luminosidade: ${luxItem.toFixed(1)} lux | Intensidade: ${pctItem}% | LED: ${ledItem === 1 ? "Ligado" : "Desligado"} |
                        <span style="color: ${classItem.cor}"> ${classItem.status} </span>
                    </li>`;
                });

                document.getElementById("historico").innerHTML = historicoHtml;

                gerarRelatorio(luxes, pcts, conds, leds);
            }
        });
}

buscarDados();
setInterval(buscarDados, 5000);
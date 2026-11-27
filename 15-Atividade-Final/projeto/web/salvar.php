<?php
$lux = $_GET['lux'] ?? null;
$pct = $_GET['pct'] ?? null;
$cond = $_GET['cond'] ?? null;
$led = $_GET['led'] ?? null;

if ($lux !== null && $pct !== null && $cond !== null && $led !== null) {
    $url = "https://atividade-final-639cf-default-rtdb.firebaseio.com/dados.json?auth=DBEEhP1frpQeD5AlsMosADhPEKZv5v1AUyzmV9tg";

    $dados = json_encode([
        "lux" => (float)$lux,
        "pct" => (int) $pct,
        "cond" => $cond,
        "led" => (int)$led
    ]);

    $opcoes = [
        'http' => [
            'method'  => 'POST',
            'header'  => "Content-Type: application/json\r\n",
            'content' => $dados
        ]   
    ];

    $resposta = file_get_contents($url, false, stream_context_create($opcoes));

    echo "Firebase respondeu: " . $resposta;
} else {
    echo "Faltam parametros";
}
?>
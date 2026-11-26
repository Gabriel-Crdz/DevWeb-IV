<?php
$temp = $_GET['tempo'] ?? null;
$dist = $_GET['distancia'] ?? null;
$vel_ms = $_GET['velocidade'] ?? null;

if ($temp && $dist && $vel_ms) {
    $url = "https://medidor-velocidade-bf318-default-rtdb.firebaseio.com/leituras.json?auth=9tdBNIyLIdt5Fbdakphn3Q5AmzCq8OHA79MLMtZn";

    $dados = json_encode([
        "tempo" => (float)$temp,
        "distancia" => (float) $dist,
        "velocidade_ms" => (float) $vel_ms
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
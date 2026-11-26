<?php

header('Content-Type: application/json');

$url = "https://medidor-velocidade-bf318-default-rtdb.firebaseio.com/leituras.json?auth=9tdBNIyLIdt5Fbdakphn3Q5AmzCq8OHA79MLMtZn";

$dados = file_get_contents($url);

echo $dados;
?>
<?php

header('Content-Type: application/json');

$url = "https://atividade-final-639cf-default-rtdb.firebaseio.com/dados.json?auth=DBEEhP1frpQeD5AlsMosADhPEKZv5v1AUyzmV9tg";

$dados = file_get_contents($url);

echo $dados;
?>

#include <WiFi.h>
#include <HTTPClient.h>

// Pinos dos sensores
#define TRIG1 5
#define ECHO1 18

#define TRIG2 19
#define ECHO2 21

// Configuracoes do Wi-Fi
const char* ssid = "Wokwi-GUEST";
const char* password = "";

// URL do servidor PHP
const char* serverUrl = "http://crdz.alwaysdata.net/salvar.php";

// Variaveis de tempo
unsigned long tempoInicial = 0;
unsigned long tempoFinal = 0;

// Funcao para medir a distancia em centimetros
float medirDistancia(int trig, int echo) {

  digitalWrite(trig, LOW);
  delayMicroseconds(2);

  digitalWrite(trig, HIGH);
  delayMicroseconds(10);

  digitalWrite(trig, LOW);

  unsigned long duracao = pulseIn(echo, HIGH, 25000);

  if (duracao == 0) {
    return -1;
  }

  return duracao * 0.0343 / 2.0;
}

void setup() {
  Serial.begin(115200);

  pinMode(TRIG1, OUTPUT);
  pinMode(ECHO1, INPUT);

  pinMode(TRIG2, OUTPUT);
  pinMode(ECHO2, INPUT);

  Serial.print("Conectando ao Wi-Fi");

  WiFi.begin(ssid, password, 6);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConectado ao Wi-Fi!");
  Serial.println("Medidor de velocidade iniciado!");
}

void loop() {

  // Primeira leitura dos sensores
  float distanciaInicial1 = medirDistancia(TRIG1, ECHO1);
  delay(60);

  float distanciaInicial2 = medirDistancia(TRIG2, ECHO2);

  tempoInicial = millis();

  // Intervalo entre as medicoes
  delay(1000);

  // Segunda leitura dos sensores
  float distanciaFinal1 = medirDistancia(TRIG1, ECHO1);
  delay(60);

  float distanciaFinal2 = medirDistancia(TRIG2, ECHO2);

  tempoFinal = millis();

  // Verifica se os sensores retornaram leituras validas
  if (distanciaInicial1 < 0 || distanciaInicial2 < 0 || distanciaFinal1 < 0 || distanciaFinal2 < 0) {

    Serial.println("Erro na leitura dos sensores!");
    delay(1000);
    return;
  }

  // Calcula o tempo em segundos
  float tempo = (tempoFinal - tempoInicial) / 1000.0;

  // Calcula a variacao das distancias em metros
  float variacao1 = abs(distanciaFinal1 - distanciaInicial1) / 100.0;

  float variacao2 = abs(distanciaFinal2 - distanciaInicial2) / 100.0;

  // Media das variacoes
  float distancia = (variacao1 + variacao2) / 2.0;

  // Calcula a velocidade em metros por segundo
  float velocidadeMS = distancia / tempo;

  Serial.println("--------------------------");

  Serial.print("Sensor 1: ");
  Serial.print(distanciaInicial1);
  Serial.print(" cm -> ");
  Serial.print(distanciaFinal1);
  Serial.println(" cm");

  Serial.print("Sensor 2: ");
  Serial.print(distanciaInicial2);
  Serial.print(" cm -> ");
  Serial.print(distanciaFinal2);
  Serial.println(" cm");

  Serial.print("Distancia: ");
  Serial.print(distancia, 3);
  Serial.println(" m");

  Serial.print("Tempo: ");
  Serial.print(tempo, 3);
  Serial.println(" s");

  Serial.print("Velocidade: ");
  Serial.print(velocidadeMS, 3);
  Serial.println(" m/s");

  Serial.println("--------------------------");

  // Envia os dados ao PHP
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String urlCompleta = String(serverUrl) + "?distancia=" + String(distancia, 3)+ "&tempo=" + String(tempo, 3) + "&velocidade=" + String(velocidadeMS, 3);

    Serial.print("Enviando para: ");
    Serial.println(urlCompleta);
    http.begin(urlCompleta);
    int httpResponseCode = http.GET();
    if (httpResponseCode > 0) {
      String payload = http.getString();
      Serial.print("Resposta do PHP: ");
      Serial.println(payload);
    } 
    else {
      Serial.print("Erro HTTP: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  } else {

    Serial.println("Wi-Fi desconectado!");
  }

  delay(5000);
}
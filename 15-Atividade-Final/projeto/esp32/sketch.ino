#include <WiFi.h>
#include <HTTPClient.h>

#define LDR_PIN 34
#define LED_PIN 26

const char* ssid = "Wokwi-GUEST";
const char* password = "";
const char* serverUrl = "http://crdz.alwaysdata.net/salvar.php";

// Constantes do LDR
const float GAMMA = 0.7;
const float RL10 = 50;
const float LIMITE_LED = 50.0;  // abaixo disso (lux) o LED acende

float lerLux() { // média de 10 leituras para estabilizar
  long soma = 0;
  for (int i = 0; i < 10; i++) {
    soma += analogRead(LDR_PIN);
    delay(10);
  }
  float valorAnalog = soma / 10.0;
  float voltagem = valorAnalog / 4095.0 * 3.3;
  float resistencia = 2000 * voltagem / (1 - voltagem / 3.3);
  float lux = pow(RL10 * 1e3 * pow(10, GAMMA) / resistencia, (1 / GAMMA));
  return lux;
}

char* classificar(float lux) {
  if (lux < 10) return "Escuro";
  if (lux < 200) return "Penumbra";
  if (lux < 1000) return "Claro";
  return "Muito claro";
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);

  Serial.print("Conectando ao Wi-Fi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConectado ao Wi-Fi!");
}

void loop() {
  delay(5000);

  float lux = lerLux();
  int pct = constrain(map((long)lux, 0, 1000, 0, 100), 0, 100);
  char* cond = classificar(lux);
  int led = (lux < LIMITE_LED) ? 1 : 0;
  digitalWrite(LED_PIN, led);

  Serial.printf("Lux: %.1f | %d%% | %s | LED: %d\n", lux, pct, cond, led);

  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String urlCompleta = String(serverUrl) + "?lux=" + String(lux, 1) +"&pct=" + String(pct) + "&cond=" + cond +"&led=" + String(led);
    Serial.print("Enviando para: ");
    Serial.println(urlCompleta);

    http.begin(urlCompleta);
    int httpResponseCode = http.GET();
    if (httpResponseCode > 0) {
      Serial.print("Resposta do PHP: ");
      Serial.println(http.getString());
    } 
    else {
      Serial.print("Erro HTTP: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  }
}
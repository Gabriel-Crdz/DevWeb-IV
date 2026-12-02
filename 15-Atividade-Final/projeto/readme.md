# Monitoramento de luz

O projeto monitora a iluminação de um ambiente, classifica a luminosidade, 
aciona automaticamente um LED quando há pouca luz e disponibiliza as medições. 
A implementação utiliza um ESP32 simulado no Wokwi, um módulo sensor fotoresistivo e um serviço web integrado ao Firebase.

## ESP32

O ESP32 atua como microcontrolador do sistema. 
Possui conversor analógico-digital (ADC), utilizado para transformar a tensão do sensor em um valor numérico. 
O GPIO 34 é empregado como entrada analógica e o GPIO 26 como saída digital.

### Como funciona o LDR

O LDR (Light Dependent Resistor) é um resistor cuja resistência varia com a incidência de luz. 
Em geral, quanto maior a iluminação, menor sua resistência. 
O módulo utilizado fornece uma tensão analógica relacionada à resistência por meio de um divisor de tensão. 
O firmware converte essa tensão em uma estimativa de iluminância, expressa em lux.

### Função lerLux()

A função realiza dez leituras analógicas no GPIO 34, com intervalo de 10 ms, e calcula a média.
Isso reduz a influência de oscilações pontuais do sinal. 
A aquisição consome aproximadamente 100 ms, além do tempo das operações

### Conversão do ADC para tensão

O cálculo assume uma resolução de 12 bits, com valores entre 0 e 4095, e uma tensão de
referência de 3,3 V. A leitura média é normalizada e multiplicada pela tensão de referência

Exemplo: uma leitura média de 2047,5 corresponde, no modelo utilizado, a 1,65 V. Em hardware
físico, a relação entre ADC e tensão pode exigir calibração; o código não realiza essa calibração.

### Calculo da luminosidade

```cpp
  float resistencia = 2000 * voltagem / (1 - voltagem / 3.3);
  float lux = pow(RL10 * 1e3 * pow(10, GAMMA) / resistencia, (1 / GAMMA));
  return lux;
```

A primeira expressão estima a resistência do LDR em ohms a partir da tensão. 
O fator 2000 faz parte do modelo de conversão adotado pelo firmware. 
A segunda expressão utiliza a curva de resposta do sensor: 
RL10 é multiplicado por 1000 para converter kΩ em Ω; pow() calcula as potências necessárias para obter a iluminância.

Exemplo matemático: para 1,65 V, a fórmula produz 6600 Ω e aproximadamente 181 lux. Trata-se
de um exemplo do cálculo implementado, não de uma medição real.

### Classificação do ambiente

| Faixa de luminosidade | Estado |
|---|---|
| Abaixo de 10 lux | Escuro |
| 10 até menos de 200 lux | Penumbra |
| 200 até menos de 1000 lux | Claro |
| 1000 lux ou mais | Muito Claro |


### Intensidade percentual

```cpp
int pct = constrain(map((long)lux, 0, 1000, 0, 100), 0, 100);
```

O map() converte a faixa de 0 a 1000 lux em uma escala de 0 a 100.
constrain() limita o resultado a esses extremos. 

A conversão para long e a aritmética inteira descartam frações. 
O percentual é um indicador relativo à escala escolhida, não uma unidade física independente.

### Acionamento do LED

```cpp
int led = (lux < LIMITE_LED) ? 1 : 0;
digitalWrite(LED_PIN, led);
```

O operador ternário atribui 1 quando a luminosidade é inferior a 50 lux e 0 nos demais casos.
digitalWrite() coloca o GPIO 26 em nível alto ou baixo, ligando ou desligando o LED. 

O limiar é independente da classificação: um ambiente em penumbra pode apresentar o LED ligado ou desligado.
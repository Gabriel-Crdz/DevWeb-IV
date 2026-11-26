# Relatório de Análise de Dados — Sistema de Monitoramento de Velocidade

## 1. Objetivo

O projeto tem como objetivo desenvolver um sistema de monitoramento de velocidade média de objetos entre dois pontos, utilizando um microcontrolador ESP32 e dois sensores ultrassônicos HC-SR04, possibilitando a coleta, o armazenamento, a visualização e a análise dos dados.

## 2. Metodologia

Os sensores ultrassônicos são posicionados a uma distância conhecida de um metro. Ao detectar a passagem de um objeto pelo primeiro sensor, o ESP32 registra o instante inicial. Quando o segundo sensor detecta o objeto, registra-se o instante final.

A partir do intervalo de tempo e da distância entre os sensores, calcula-se a velocidade média do objeto.

Os dados são encaminhados por meio de requisições HTTP GET a um servidor PHP, responsável pelo armazenamento das informações no Firebase Realtime Database.

Uma interface web consulta os registros armazenados a cada cinco segundos, permitindo a apresentação e a análise das medições.

## 3. Análise dos dados

Para a interpretação dos dados coletados, são utilizados indicadores de estatística descritiva, incluindo média aritmética, valores máximos e mínimos, desvio padrão amostral e frequência de medições acima do limite estabelecido.

As velocidades são classificadas em quatro categorias:

- Baixa: inferior a 0,5 m/s.
- Normal: entre 0,5 e 2 m/s.
- Atenção: superior a 2 m/s e inferior ou igual a 3 m/s.
- Crítica: superior a 3 m/s.

O sistema também identifica variações superiores a 1 m/s entre medições consecutivas e apresenta mensagens de alerta na interface.

## 4. Apresentação dos resultados

Os resultados são apresentados em um painel de monitoramento contendo a última medição, o histórico de registros, a classificação das velocidades e os indicadores estatísticos calculados.

Após a coleta experimental, serão analisadas a distribuição das velocidades, a variabilidade dos registros e a frequência de ocorrências acima do limite estabelecido.

## 5. Limitações

A precisão das medições está relacionada à frequência de leitura dos sensores, ao posicionamento dos componentes e às características físicas dos objetos detectados.

O sistema foi desenvolvido para fins acadêmicos, em ambiente controlado, não sendo destinado à fiscalização de velocidade de veículos.

## 6. Conclusão

Espera-se que o sistema possibilite a integração entre dispositivos IoT, serviços de armazenamento em nuvem e aplicações web, demonstrando como dados coletados por sensores podem ser transformados em informações relevantes por meio da análise estatística e de regras de classificação.
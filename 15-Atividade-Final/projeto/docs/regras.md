# Regras e textos de alerta

Considerando um protótipo com dois sensores separados por 1 metro, podemos estabelecer um limite de velocidade de referência de 2 m/s (7,2 km/h).

### **Regras e textos de alerta — Sistema de Monitoramento de Velocidade**

| Status           | Condição (regra)                                            | Texto no painel (Dashboard)                       | Notificação / Alerta                       | Cor sugerida |
| ---------------- | ----------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------ | ------------ |
| Velocidade baixa | Abaixo de 0,5 m/s                                           | Objeto deslocando-se lentamente.                  | Nenhuma notificação.                       | Azul         |
| Normal           | Entre 0,5 e 2 m/s                                           | Velocidade dentro do limite estabelecido.         | Nenhuma notificação.                       | Verde        |
| Atenção          | Acima de 2 até 3 m/s                                        | Atenção: velocidade acima do limite recomendado.  | Alerta: limite de velocidade ultrapassado. | Amarelo      |
| Crítico          | Acima de 3 m/s                                              | Velocidade muito acima do limite estabelecido.    | URGENTE: velocidade crítica registrada.    | Vermelho     |
| Variação brusca  | Diferença superior a 1 m/s entre duas medições consecutivas | Variação significativa entre as últimas medições. | Atenção: mudança brusca de velocidade.     | Laranja      |
| Offline / Erro   | Falha na consulta ou leitura inválida                       | Não foi possível obter os dados.                  | Verifique a comunicação com o servidor.    | Cinza        |

# Passo Certo Informática

App gratuito para aprender informática e TI, do básico ao avançado, com explicação passo a passo.
Serve para curiosos, estudantes, profissionais e quem faz provas. Irmão do Passo Certo Matemática. Para usar no computador, abra o `index.html` no navegador.

## Como funciona
- **Aprender:** explicação curta, recurso interativo e questão resolvida um passo por vez.
- **Praticar:** 8 questões por rodada, com correção na hora. Primeiro vêm as que você errou ou nunca viu.
- **Simulado:** 15 questões com cronômetro e diagnóstico por assunto no fim.
- **Meus erros:** o que foi errado ou marcado como "não sei" só sai depois de 2 acertos.

O progresso fica salvo no próprio navegador (chaves `ti-...` do localStorage), sem cadastro.

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | Página única |
| `css/app.css` | Visual, com modo claro e escuro |
| `js/motor.js` | Motor de questões, progresso, erros, simulado e diagnóstico (objeto `TI`) |
| `js/app.js` | Telas e lista de módulos (`TRILHA`) |
| `js/modulo1.js` | Módulo 1: Fundamentos da computação |
| `js/modulo2.js` | Módulo 2: Hardware |
| `js/modulo3.js` | Módulo 3: Energia e Windows |

## Criar outro módulo
1. Copie a estrutura do `js/modulo3.js` para `js/modulo4.js` e use `TI.modulo({ n: 4, ... })`.
2. Inclua o script no `index.html`, antes do `js/app.js`. O cartão do módulo se ativa sozinho.
3. Aumente o `?v=` dos arquivos no `index.html`.

Questões novas entram sempre no fim do `banco`: a posição é o código que guarda os erros.

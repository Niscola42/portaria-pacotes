# Portaria Pacotes

Protótipo do fluxo de recebimento e retirada de encomendas para condomínios.

## Rodar

```bash
npm install
npm start
```

Abra no Expo Go em um aparelho para testar a leitura pela câmera. No navegador, use a opção de digitação manual.

## Escopo atual

- dados fictícios de condomínio, moradores e porteiro;
- leitura de QR Code e códigos de barras;
- seleção de morador e unidade;
- registro persistido no aparelho;
- lista de encomendas pendentes;
- retirada por PIN;
- histórico de movimentações.

O backend, OCR e WhatsApp automático ficam para a etapa seguinte do piloto.

## Testes automatizados

O primeiro cenário automatizado usa Cucumber para verificar a normalização do código de rastreio.

```bash
npm test
npm run lint
npm run test:coverage
```

A pipeline do GitLab executa a verificação do TypeScript, os testes Cucumber, a análise estática com ESLint e a medição de cobertura com c8. Se qualquer etapa falhar, a pipeline é marcada em vermelho.

## Teste de mutação

Com Node.js 24, instale as dependências com `npm ci` e execute:

```bash
npm run test:mutation
```

O StrykerJS altera temporariamente apenas `src/reminder-rules.ts` e roda a suíte Cucumber para cada mutação. Se a suíte passar sem a alteração e falhar com ela, a mutação foi detectada. Abra `reports/mutation/mutation.html` para ver o resultado. O piloto roda localmente, sem pontuação mínima e sem alterar a pipeline.

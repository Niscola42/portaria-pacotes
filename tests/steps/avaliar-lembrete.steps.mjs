import assert from "node:assert/strict";
import { Given, Then, When } from "@cucumber/cucumber";
import { evaluatePackageReminder } from "../../src/reminder-rules.ts";

let encomenda;
let morador;
let resultado;

Given("uma encomenda com situação {string}", function (situacao) {
  encomenda = {
    id: "pacote-lembrete",
    trackingCode: "BR987654321BR",
    residentId: "morador-1",
    volumes: 1,
    receivedAt: "2026-11-08T10:00:00.000Z",
    receivedBy: "Marcos Almeida",
    pickupPin: "4321",
    notificationCount: 1,
    lastNotificationAt: "2026-11-08T10:00:00.000Z",
    status: situacao,
  };

  morador = {
    id: "morador-1",
    name: "Maria Silva",
    block: "A",
    apartment: "101",
    phone: "5571999991001",
  };
});

Given("que a encomenda possui {int} notificação/notificações", function (quantidade) {
  encomenda.notificationCount = quantidade;
});

Given("que o telefone do morador é {string}", function (telefone) {
  morador.phone = telefone;
});

Given("que a encomenda foi recebida em {string}", function (data) {
  encomenda.receivedAt = data;
});

Given("que a última notificação ocorreu em {string}", function (data) {
  encomenda.lastNotificationAt = data;
});

When("o sistema avaliar o lembrete em {string}", function (data) {
  resultado = evaluatePackageReminder(encomenda, morador, new Date(data));
});

Then("a ação do lembrete deve ser {string}", function (acaoEsperada) {
  assert.equal(resultado.action, acaoEsperada);
});

Then("a prioridade do lembrete deve ser {string}", function (prioridadeEsperada) {
  assert.equal(resultado.priority, prioridadeEsperada);
});

Then("o motivo deve indicar {string}", function (motivoEsperado) {
  assert.equal(resultado.reason, motivoEsperado);
});

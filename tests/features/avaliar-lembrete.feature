# language: pt

Funcionalidade: Avaliação de lembrete de encomenda
  Para evitar notificações excessivas e encomendas esquecidas
  Como porteiro
  Quero saber quando um novo lembrete pode ser enviado ao morador

  Cenário: Bloquear lembrete de encomenda retirada
    Dado uma encomenda com situação "collected"
    E que a encomenda possui 1 notificação
    E que o telefone do morador é "5571999991001"
    E que a encomenda foi recebida em "2026-11-08T10:00:00.000Z"
    E que a última notificação ocorreu em "2026-11-10T10:00:00.000Z"
    Quando o sistema avaliar o lembrete em "2026-11-12T14:00:00.000Z"
    Então a ação do lembrete deve ser "blocked"

  Cenário: Bloquear lembrete quando o telefone for inválido
    Dado uma encomenda com situação "pending"
    E que a encomenda possui 1 notificação
    E que o telefone do morador é "7199999"
    E que a encomenda foi recebida em "2026-11-08T10:00:00.000Z"
    E que a última notificação ocorreu em "2026-11-10T10:00:00.000Z"
    Quando o sistema avaliar o lembrete em "2026-11-12T14:00:00.000Z"
    Então a ação do lembrete deve ser "blocked"

  Cenário: Aguardar antes de completar 24 horas
    Dado uma encomenda com situação "pending"
    E que a encomenda possui 1 notificação
    E que o telefone do morador é "5571999991001"
    E que a encomenda foi recebida em "2026-11-11T10:00:00.000Z"
    E que a última notificação ocorreu em "2026-11-11T15:00:00.000Z"
    Quando o sistema avaliar o lembrete em "2026-11-12T14:00:00.000Z"
    Então a ação do lembrete deve ser "wait"

  Cenário: Permitir lembrete ao completar 24 horas
    Dado uma encomenda com situação "pending"
    E que a encomenda possui 1 notificação
    E que o telefone do morador é "5571999991001"
    E que a encomenda foi recebida em "2026-11-10T14:00:00.000Z"
    E que a última notificação ocorreu em "2026-11-11T14:00:00.000Z"
    Quando o sistema avaliar o lembrete em "2026-11-12T14:00:00.000Z"
    Então a ação do lembrete deve ser "send"

  Cenário: Bloquear lembrete ao atingir três notificações
    Dado uma encomenda com situação "pending"
    E que a encomenda possui 3 notificações
    E que o telefone do morador é "5571999991001"
    E que a encomenda foi recebida em "2026-11-10T14:00:00.000Z"
    E que a última notificação ocorreu em "2026-11-11T14:00:00.000Z"
    Quando o sistema avaliar o lembrete em "2026-11-12T14:00:00.000Z"
    Então a ação do lembrete deve ser "blocked"

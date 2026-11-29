import type { PackageItem, Resident } from "./types";

export type ReminderDecision = {
  action: "send" | "wait" | "blocked";
  priority: "normal" | "attention" | "urgent";
  reason: string;
  formattedPhone?: string;
};

const HOUR_IN_MS = 60 * 60 * 1000;
const DAY_IN_MS = 24 * HOUR_IN_MS;
const MAX_NOTIFICATIONS = 3;

export function evaluatePackageReminder(
  item: PackageItem,
  resident: Resident,
  now = new Date(),
): ReminderDecision {
  if (item.status === "collected") {
    return {
      action: "blocked",
      priority: "normal",
      reason: "A encomenda já foi retirada",
    };
  }

  const phone = resident.phone.replace(/\D/g, "");

  if (phone.length !== 13) {
    return {
      action: "blocked",
      priority: "attention",
      reason: "O telefone do morador é inválido",
    };
  }

  if (item.notificationCount >= MAX_NOTIFICATIONS) {
    return {
      action: "blocked",
      priority: "attention",
      reason: "O limite de notificações foi atingido",
    };
  }

  const lastNotificationAt = new Date(item.lastNotificationAt).getTime();
  const receivedAt = new Date(item.receivedAt).getTime();

  if (Number.isNaN(lastNotificationAt) || Number.isNaN(receivedAt)) {
    return {
      action: "blocked",
      priority: "attention",
      reason: "A encomenda tem uma data inválida",
    };
  }

  const elapsedHours = (now.getTime() - lastNotificationAt) / HOUR_IN_MS;
  const waitingDays = Math.floor((now.getTime() - receivedAt) / DAY_IN_MS);

  if (elapsedHours < 24) {
    return {
      action: "wait",
      priority: waitingDays >= 3 ? "urgent" : "normal",
      reason: "A última notificação foi enviada há menos de 24 horas",
    };
  }

  return {
    action: "send",
    priority: waitingDays >= 3 ? "urgent" : "attention",
    reason: waitingDays >= 3
      ? "A encomenda aguarda retirada há pelo menos 3 dias"
      : "Um novo lembrete pode ser enviado",
    formattedPhone: formatWhatsAppPhone(phone),
  };
}

function formatWhatsAppPhone(phone: string) {
  return `+${phone.slice(0, 2)} (${phone.slice(2, 4)}) ${phone.slice(4, 9)}-${phone.slice(9)}`;
}

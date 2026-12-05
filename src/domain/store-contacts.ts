export const CONTACT_GROUPS = ["Vendas", "Atendimento", "Financeiro"] as const;

export type ContactGroup = (typeof CONTACT_GROUPS)[number];

export interface StoreContactLike {
  id: string;
  name: string;
  role: string | null;
  group: string;
  phone: string;
  description: string | null;
  sortOrder: number;
  isActive: boolean;
  isDefaultForOrders: boolean;
}

/** Normaliza para dígitos internacionais. Números BR sem DDI recebem 55. */
export function normalizeWhatsAppPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return digits;
}

export function isValidWhatsAppPhone(value: string): boolean {
  const phone = normalizeWhatsAppPhone(value);
  return /^\d{10,15}$/.test(phone);
}

export function formatPhoneDisplay(value: string): string {
  const phone = normalizeWhatsAppPhone(value);
  if (phone.startsWith("55") && phone.length === 13) {
    return `+55 (${phone.slice(2, 4)}) ${phone.slice(4, 9)}-${phone.slice(9)}`;
  }
  if (phone.startsWith("55") && phone.length === 12) {
    return `+55 (${phone.slice(2, 4)}) ${phone.slice(4, 8)}-${phone.slice(8)}`;
  }
  return phone ? `+${phone}` : "";
}

export function whatsappUrl(phone: string, message?: string): string {
  const normalized = normalizeWhatsAppPhone(phone);
  const base = normalized ? `https://wa.me/${normalized}` : "https://wa.me/";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function groupStoreContacts<T extends StoreContactLike>(
  contacts: readonly T[]
): Array<{ group: string; items: T[] }> {
  const groups: Array<{ group: string; items: T[] }> = [];
  for (const contact of contacts) {
    const existing = groups.find((item) => item.group === contact.group);
    if (existing) existing.items.push(contact);
    else groups.push({ group: contact.group, items: [contact] });
  }
  return groups;
}

export function defaultStoreContact<T extends StoreContactLike>(
  contacts: readonly T[]
): T | undefined {
  return (
    contacts.find((contact) => contact.isActive && contact.isDefaultForOrders) ??
    contacts.find((contact) => contact.isActive)
  );
}

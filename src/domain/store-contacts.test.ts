import { describe, expect, it } from "vitest";

import {
  defaultStoreContact,
  formatPhoneDisplay,
  groupStoreContacts,
  isValidWhatsAppPhone,
  normalizeWhatsAppPhone,
  whatsappUrl,
  type StoreContactLike,
} from "./store-contacts";

const contato = (overrides: Partial<StoreContactLike>): StoreContactLike => ({
  id: "1",
  name: "Ana",
  role: "Vendedora",
  group: "Vendas",
  phone: "5554999999999",
  description: null,
  sortOrder: 0,
  isActive: true,
  isDefaultForOrders: false,
  ...overrides,
});

describe("telefone da loja", () => {
  it("normaliza número brasileiro com máscara", () => {
    expect(normalizeWhatsAppPhone("(54) 99999-9999")).toBe("5554999999999");
    expect(normalizeWhatsAppPhone("+55 (54) 3232-3232")).toBe("555432323232");
  });

  it("valida números utilizáveis no WhatsApp", () => {
    expect(isValidWhatsAppPhone("(54) 99999-9999")).toBe(true);
    expect(isValidWhatsAppPhone("123")).toBe(false);
  });

  it("formata para exibição", () => {
    expect(formatPhoneDisplay("5554999999999")).toBe("+55 (54) 99999-9999");
    expect(formatPhoneDisplay("555432323232")).toBe("+55 (54) 3232-3232");
  });

  it("monta URL com mensagem", () => {
    expect(whatsappUrl("(54) 99999-9999", "Olá, tudo bem?")).toBe(
      "https://wa.me/5554999999999?text=Ol%C3%A1%2C%20tudo%20bem%3F"
    );
  });
});

describe("agrupamento e padrão", () => {
  it("preserva a ordem dos grupos", () => {
    const groups = groupStoreContacts([
      contato({ id: "1", group: "Financeiro" }),
      contato({ id: "2", group: "Vendas" }),
      contato({ id: "3", group: "Financeiro" }),
    ]);
    expect(groups.map((group) => group.group)).toEqual(["Financeiro", "Vendas"]);
    expect(groups[0].items.map((item) => item.id)).toEqual(["1", "3"]);
  });

  it("prioriza o contato marcado como padrão", () => {
    const contacts = [
      contato({ id: "1" }),
      contato({ id: "2", isDefaultForOrders: true }),
    ];
    expect(defaultStoreContact(contacts)?.id).toBe("2");
  });

  it("ignora inativos ao escolher o padrão", () => {
    const contacts = [
      contato({ id: "1", isDefaultForOrders: true, isActive: false }),
      contato({ id: "2" }),
    ];
    expect(defaultStoreContact(contacts)?.id).toBe("2");
  });
});

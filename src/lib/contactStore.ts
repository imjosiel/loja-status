import type { StoreContact } from "@prisma/client";

import { normalizeWhatsAppPhone } from "@/domain/store-contacts";

import { prisma } from "./prisma";

export interface StoreContactView {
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

export interface StoreContactInput {
  name: string;
  role?: string | null;
  group: string;
  phone: string;
  description?: string | null;
  sortOrder: number;
  isActive: boolean;
  isDefaultForOrders: boolean;
}

function toView(contact: StoreContact): StoreContactView {
  return {
    id: contact.id,
    name: contact.name,
    role: contact.role,
    group: contact.group,
    phone: contact.phone,
    description: contact.description,
    sortOrder: contact.sortOrder,
    isActive: contact.isActive,
    isDefaultForOrders: contact.isDefaultForOrders,
  };
}

function normalizedInput(input: StoreContactInput) {
  const isDefaultForOrders = input.isDefaultForOrders && input.isActive;
  return {
    name: input.name.trim(),
    role: input.role?.trim() || null,
    group: input.group.trim(),
    phone: normalizeWhatsAppPhone(input.phone),
    description: input.description?.trim() || null,
    sortOrder: input.sortOrder,
    isActive: input.isActive,
    isDefaultForOrders,
  };
}

export async function listActiveStoreContacts(): Promise<StoreContactView[]> {
  const contacts = await prisma.storeContact.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return contacts.map(toView);
}

export async function listAllStoreContacts(): Promise<StoreContactView[]> {
  const contacts = await prisma.storeContact.findMany({
    orderBy: [{ isActive: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
  });
  return contacts.map(toView);
}

export async function createStoreContact(
  input: StoreContactInput
): Promise<StoreContactView> {
  const data = normalizedInput(input);
  return prisma.$transaction(async (tx) => {
    if (data.isDefaultForOrders) {
      await tx.storeContact.updateMany({
        where: { isDefaultForOrders: true },
        data: { isDefaultForOrders: false },
      });
    }
    const contact = await tx.storeContact.create({ data });
    return toView(contact);
  });
}

export async function updateStoreContact(
  id: string,
  input: StoreContactInput
): Promise<StoreContactView | null> {
  const data = normalizedInput(input);
  return prisma.$transaction(async (tx) => {
    const current = await tx.storeContact.findUnique({ where: { id } });
    if (!current) return null;

    if (data.isDefaultForOrders) {
      await tx.storeContact.updateMany({
        where: { isDefaultForOrders: true, id: { not: id } },
        data: { isDefaultForOrders: false },
      });
    }

    const contact = await tx.storeContact.update({
      where: { id },
      data,
    });
    return toView(contact);
  });
}

export async function deleteStoreContact(id: string): Promise<boolean> {
  const deleted = await prisma.storeContact.deleteMany({ where: { id } });
  return deleted.count > 0;
}

export async function setDefaultStoreContact(id: string): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const current = await tx.storeContact.findUnique({ where: { id } });
    if (!current) return false;

    await tx.storeContact.updateMany({
      where: { isDefaultForOrders: true },
      data: { isDefaultForOrders: false },
    });
    await tx.storeContact.update({
      where: { id },
      data: { isActive: true, isDefaultForOrders: true },
    });
    return true;
  });
}

"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/auth";
import { canAccessAdmin } from "@/domain/admin-access";
import {
  CONTACT_GROUPS,
  isValidWhatsAppPhone,
} from "@/domain/store-contacts";
import { getAdminEmails } from "@/lib/adminStore";
import {
  createStoreContact,
  deleteStoreContact,
  setDefaultStoreContact,
  updateStoreContact,
  type StoreContactInput,
} from "@/lib/contactStore";

export type ContactActionState = { message: string; ok?: boolean };

async function requireAdmin(): Promise<boolean> {
  const session = await auth();
  const admins = await getAdminEmails();
  return canAccessAdmin(session?.user?.email, admins);
}

function revalidateContacts(): void {
  revalidatePath("/");
  revalidatePath("/politicas");
  revalidatePath("/termos");
  revalidatePath("/admin/contatos");
}

function parseInput(
  formData: FormData
): { input: StoreContactInput } | { error: string } {
  const name = String(formData.get("name") ?? "").trim();
  const group = String(formData.get("group") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const sortOrderRaw = String(formData.get("sortOrder") ?? "0").trim();
  const sortOrder = Number(sortOrderRaw);

  if (!name) return { error: "Informe o nome do contato." };
  if (!(CONTACT_GROUPS as readonly string[]).includes(group)) {
    return { error: "Escolha o setor do contato." };
  }
  if (!phone || !isValidWhatsAppPhone(phone)) {
    return { error: "Informe um WhatsApp válido com DDD." };
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 9999) {
    return { error: "A ordem deve ser um número entre 0 e 9999." };
  }

  return {
    input: {
      name,
      role: String(formData.get("role") ?? "").trim() || null,
      group,
      phone,
      description: String(formData.get("description") ?? "").trim() || null,
      sortOrder,
      isActive: formData.get("isActive") === "on",
      isDefaultForOrders: formData.get("isDefaultForOrders") === "on",
    },
  };
}

export async function saveStoreContactAction(
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  if (!(await requireAdmin())) return { message: "Acesso negado." };

  const parsed = parseInput(formData);
  if ("error" in parsed) return { message: parsed.error };

  const id = String(formData.get("id") ?? "").trim();

  try {
    if (id) {
      const updated = await updateStoreContact(id, parsed.input);
      if (!updated) return { message: "Contato não encontrado." };
    } else {
      await createStoreContact(parsed.input);
    }
    revalidateContacts();
    return { message: "Contato salvo.", ok: true };
  } catch {
    return { message: "Não foi possível salvar o contato." };
  }
}

export async function deleteStoreContactAction(
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  if (!(await requireAdmin())) return { message: "Acesso negado." };

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { message: "Contato não informado." };

  try {
    const deleted = await deleteStoreContact(id);
    if (!deleted) return { message: "Contato não encontrado." };
    revalidateContacts();
    return { message: "Contato removido.", ok: true };
  } catch {
    return { message: "Não foi possível remover o contato." };
  }
}

export async function setDefaultStoreContactAction(
  _prev: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  if (!(await requireAdmin())) return { message: "Acesso negado." };

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { message: "Contato não informado." };

  try {
    const updated = await setDefaultStoreContact(id);
    if (!updated) return { message: "Contato não encontrado." };
    revalidateContacts();
    return { message: "Contato padrão atualizado.", ok: true };
  } catch {
    return { message: "Não foi possível atualizar o contato padrão." };
  }
}

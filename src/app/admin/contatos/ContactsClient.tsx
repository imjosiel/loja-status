"use client";

import { useActionState, useState } from "react";
import { PhoneCall, Plus, Trash2 } from "lucide-react";

import {
  deleteStoreContactAction,
  saveStoreContactAction,
  setDefaultStoreContactAction,
  type ContactActionState,
} from "@/contact-actions";
import { CONTACT_GROUPS, formatPhoneDisplay } from "@/domain/store-contacts";
import type { StoreContactView } from "@/lib/contactStore";
import { PANEL } from "@/components/admin/AdminShell";

const input =
  "mt-1 w-full rounded-xl border border-[#E4DCC8] bg-white px-3 py-2.5 text-sm text-[#12100C] placeholder:text-[#9A927E] focus:border-rosegold";

const initialState: ContactActionState = { message: "" };

interface FormState {
  id: string;
  name: string;
  role: string;
  group: string;
  phone: string;
  description: string;
  sortOrder: string;
  isActive: boolean;
  isDefaultForOrders: boolean;
}

const emptyForm: FormState = {
  id: "",
  name: "",
  role: "",
  group: "Vendas",
  phone: "",
  description: "",
  sortOrder: "0",
  isActive: true,
  isDefaultForOrders: false,
};

export function ContactsClient({ contacts }: { contacts: StoreContactView[] }) {
  const [state, action, pending] = useActionState(saveStoreContactAction, initialState);
  const [form, setForm] = useState<FormState>(emptyForm);

  const update = (patch: Partial<FormState>) =>
    setForm((previous) => ({ ...previous, ...patch }));

  const startEdit = (contact: StoreContactView) => {
    setForm({
      id: contact.id,
      name: contact.name,
      role: contact.role ?? "",
      group: contact.group,
      phone: contact.phone,
      description: contact.description ?? "",
      sortOrder: String(contact.sortOrder),
      isActive: contact.isActive,
      isDefaultForOrders: contact.isDefaultForOrders,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className={`${PANEL} px-5 py-4`}>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#2B4538] uppercase">
          Loja Status · Admin
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#12100C]">
          Contatos da loja
        </h1>
        <p className="mt-0.5 text-[11px] text-[#6E6858]">
          Números profissionais de vendedoras e setores exibidos para as clientes.
        </p>
      </div>

      <div className={`${PANEL} p-5 sm:p-6`}>
        <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
          {form.id ? <PhoneCall className="h-5 w-5 text-[#8A6E22]" /> : <Plus className="h-5 w-5 text-[#8A6E22]" />}
          {form.id ? "Editar contato" : "Adicionar contato"}
        </h2>

        <form action={action} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="id" value={form.id} />

          <label className="block">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              Nome
            </span>
            <input
              name="name"
              required
              value={form.name}
              onChange={(event) => update({ name: event.target.value })}
              placeholder="Irene"
              className={input}
            />
          </label>

          <label className="block">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              Função
            </span>
            <input
              name="role"
              value={form.role}
              onChange={(event) => update({ role: event.target.value })}
              placeholder="Vendedora ou Setor Caixa"
              className={input}
            />
          </label>

          <label className="block">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              Setor
            </span>
            <select
              name="group"
              required
              value={form.group}
              onChange={(event) => update({ group: event.target.value })}
              className={input}
            >
              {CONTACT_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              WhatsApp
            </span>
            <input
              name="phone"
              required
              inputMode="tel"
              value={form.phone}
              onChange={(event) => update({ phone: event.target.value })}
              placeholder="(54) 99999-9999"
              className={input}
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              Observação (opcional)
            </span>
            <input
              name="description"
              value={form.description}
              onChange={(event) => update({ description: event.target.value })}
              placeholder="Ex.: atendimento de segunda a sábado"
              className={input}
            />
          </label>

          <label className="block">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A463A] uppercase">
              Ordem
            </span>
            <input
              name="sortOrder"
              type="number"
              min={0}
              max={9999}
              step={1}
              required
              value={form.sortOrder}
              onChange={(event) => update({ sortOrder: event.target.value })}
              className={input}
            />
          </label>

          <div className="flex flex-wrap items-end gap-5 pb-2">
            <label className="flex items-center gap-2 text-xs text-[#4A463A]">
              <input
                name="isActive"
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => update({ isActive: event.target.checked })}
                className="h-4 w-4 accent-copper"
              />
              Visível no site
            </label>
            <label className="flex items-center gap-2 text-xs text-[#4A463A]">
              <input
                name="isDefaultForOrders"
                type="checkbox"
                checked={form.isDefaultForOrders}
                onChange={(event) =>
                  update({
                    isDefaultForOrders: event.target.checked,
                    isActive: event.target.checked || form.isActive,
                  })
                }
                className="h-4 w-4 accent-copper"
              />
              Receber pedidos da sacola
            </label>
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={pending}
              className="cursor-pointer rounded-full bg-[#14120C] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              {pending ? "Salvando..." : form.id ? "Salvar alterações" : "Adicionar contato"}
            </button>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(emptyForm)}
                className="cursor-pointer rounded-full border border-[#E4DCC8] px-4 py-2 text-xs font-semibold text-[#4A463A] hover:text-[#12100C]"
              >
                Novo contato
              </button>
            )}
            {state.message && (
              <span className="text-[11px] font-semibold text-[#8A6E22]">{state.message}</span>
            )}
          </div>
        </form>
      </div>

      <div className={`${PANEL} overflow-hidden`}>
        <div className="border-b border-[#E8DCC6] px-5 py-4">
          <h2 className="font-serif text-xl font-semibold">
            {contacts.length} {contacts.length === 1 ? "contato" : "contatos"}
          </h2>
        </div>

        {contacts.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#6E6858]">
            Nenhum contato cadastrado. Adicione o número profissional de cada vendedora ou setor.
          </p>
        ) : (
          <div className="divide-y divide-[#EFE9DC]">
            {CONTACT_GROUPS.map((group) => {
              const items = contacts.filter((contact) => contact.group === group);
              if (items.length === 0) return null;
              return (
                <section key={group} className="px-5 py-4">
                  <h3 className="text-[10px] font-semibold tracking-[0.18em] text-[#8A6E22] uppercase">
                    {group}
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {items.map((contact) => (
                      <ContactRow
                        key={contact.id}
                        contact={contact}
                        onEdit={() => startEdit(contact)}
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function ContactRow({
  contact,
  onEdit,
}: {
  contact: StoreContactView;
  onEdit: () => void;
}) {
  return (
    <li className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#EFE9DC] bg-[#FDFAF8] p-4">
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#12100C]">
          {contact.name}
          {contact.isDefaultForOrders && (
            <span className="rounded-full bg-[#284737] px-2 py-0.5 text-[9px] font-semibold text-[#F7F1E6]">
              Recebe pedidos
            </span>
          )}
          {!contact.isActive && (
            <span className="rounded-full bg-[#EFE9DC] px-2 py-0.5 text-[9px] font-semibold text-[#6E6858]">
              Oculto
            </span>
          )}
        </p>
        <p className="mt-0.5 text-[11px] text-[#6E6858]">
          {[contact.role, formatPhoneDisplay(contact.phone)].filter(Boolean).join(" · ")}
        </p>
        {contact.description && (
          <p className="mt-1 text-[11px] text-[#9A927E]">{contact.description}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onEdit}
          className="cursor-pointer rounded-full border border-[#E4DCC8] px-3 py-1.5 text-[10px] font-semibold text-[#4A463A] transition-colors hover:border-[#8A6E22] hover:text-[#12100C]"
        >
          Editar
        </button>
        {!contact.isDefaultForOrders && <SetDefaultButton id={contact.id} />}
        <DeleteButton id={contact.id} name={contact.name} />
      </div>
    </li>
  );
}

function SetDefaultButton({ id }: { id: string }) {
  const [state, action, pending] = useActionState(
    setDefaultStoreContactAction,
    initialState
  );

  return (
    <form action={action} className="flex items-center gap-1.5">
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer rounded-full border border-[#E4DCC8] px-3 py-1.5 text-[10px] font-semibold text-[#4A463A] transition-colors hover:border-[#284737] hover:text-[#284737] disabled:opacity-40"
      >
        {pending ? "Definindo..." : "Usar nos pedidos"}
      </button>
      {state.message && !state.ok && (
        <span className="text-[10px] font-semibold text-[#A8432F]">{state.message}</span>
      )}
    </form>
  );
}

function DeleteButton({ id, name }: { id: string; name: string }) {
  const [state, action, pending] = useActionState(deleteStoreContactAction, initialState);
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex items-center gap-1.5">
      {confirming ? (
        <form action={action} className="flex items-center gap-1.5">
          <input type="hidden" name="id" value={id} />
          <span className="text-[10px] font-semibold text-[#8A6E22]">
            Remover {name} do site?
          </span>
          <button
            type="submit"
            disabled={pending}
            className="cursor-pointer rounded-full bg-[#A8432F] px-3 py-1.5 text-[10px] font-semibold text-white disabled:opacity-50"
          >
            {pending ? "..." : "Remover"}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="cursor-pointer rounded-full border border-[#E4DCC8] px-3 py-1.5 text-[10px] font-semibold text-[#4A463A]"
          >
            Voltar
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          aria-label={`Remover ${name}`}
          className="cursor-pointer rounded-full border border-[#E4DCC8] p-1.5 text-[#6E6858] transition-colors hover:border-[#A8432F] hover:text-[#A8432F]"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
      {state.message && !state.ok && (
        <span className="text-[10px] font-semibold text-[#A8432F]">{state.message}</span>
      )}
    </div>
  );
}

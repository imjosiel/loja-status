"use client";

import { useState } from "react";
import { MessageCircle, PhoneCall, X } from "lucide-react";

import {
  formatPhoneDisplay,
  groupStoreContacts,
  whatsappUrl,
  type StoreContactLike,
} from "@/domain/store-contacts";

const FALLBACK_ID = "atendimento-geral";

export function StoreContactMenu({
  contacts,
  fallbackPhone,
}: {
  contacts: StoreContactLike[];
  fallbackPhone?: string;
}) {
  const [open, setOpen] = useState(false);

  const displayContacts: StoreContactLike[] =
    contacts.length > 0
      ? contacts
      : fallbackPhone
        ? [
            {
              id: FALLBACK_ID,
              name: "Atendimento da loja",
              role: null,
              group: "Atendimento",
              phone: fallbackPhone,
              description: null,
              sortOrder: 0,
              isActive: true,
              isDefaultForOrders: true,
            },
          ]
        : [];

  if (displayContacts.length === 0) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Falar com a loja"
        className="fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#284737] px-4 py-3 text-xs font-semibold text-[#F7F1E6] shadow-xl transition-transform hover:-translate-y-0.5"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        <span className="hidden sm:inline">Falar com a loja</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-40">
          <button
            type="button"
            aria-label="Fechar contatos"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-[#12100C]/35 backdrop-blur-[2px]"
          />
          <section
            aria-label="Contatos da loja"
            className="absolute bottom-24 left-5 flex max-h-[75vh] w-[min(92vw,360px)] flex-col overflow-hidden rounded-[20px] border border-latte bg-cream text-espresso shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-latte px-5 py-4">
              <div>
                <h2 className="font-serif text-xl font-semibold">Fale com a gente</h2>
                <p className="mt-0.5 text-[11px] text-mocha">
                  Escolha um setor ou uma vendedora para conversar no WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar contatos"
                className="cursor-pointer rounded-full border border-latte p-1.5 text-mocha transition-colors hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-4">
              {groupStoreContacts(displayContacts).map((group) => (
                <div key={group.group} className="mb-5 last:mb-0">
                  <h3 className="text-[10px] font-semibold tracking-[0.18em] text-[#8A6E22] uppercase">
                    {group.group}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {group.items.map((contact) => (
                      <li key={contact.id}>
                        <a
                          href={whatsappUrl(
                            contact.phone,
                            `Olá! Vim pelo site da Loja Status e gostaria de atendimento.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 rounded-2xl border border-latte bg-sand/45 p-3 transition-colors hover:border-rosegold hover:bg-sand/70"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#284737] text-[#F7F1E6]">
                            <PhoneCall className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                              {contact.name}
                              {contact.isDefaultForOrders && contact.id !== FALLBACK_ID && (
                                <span className="rounded-full bg-[#284737] px-1.5 py-0.5 text-[8px] font-semibold text-[#F7F1E6]">
                                  Pedidos
                                </span>
                              )}
                            </span>
                            <span className="tabular-price mt-0.5 block text-[10px] text-mocha">
                              {[contact.role, formatPhoneDisplay(contact.phone)]
                                .filter(Boolean)
                                .join(" · ")}
                            </span>
                            {contact.description && (
                              <span className="mt-0.5 block text-[10px] text-muted">
                                {contact.description}
                              </span>
                            )}
                          </span>
                          <MessageCircle className="h-4 w-4 shrink-0 text-[#284737]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

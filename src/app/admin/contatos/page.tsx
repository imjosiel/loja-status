// Lê o banco no request — opt-out de prerender (Next 16).
export const instant = false;

import { listAllStoreContacts } from "@/lib/contactStore";

import { ContactsClient } from "./ContactsClient";

export default async function ContactsPage() {
  const contacts = await listAllStoreContacts();
  return <ContactsClient contacts={contacts} />;
}

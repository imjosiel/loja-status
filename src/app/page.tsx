import { connection } from "next/server";

import { getCategoriesFromDb, getProductsFromDb } from "@/lib/catalogDb";
import { listActiveStoreContacts } from "@/lib/contactStore";
import { storeInfo } from "@/lib/storeInfo";
import {
  gatewayIsConfigured,
  getCheckoutSettings,
  type CheckoutSettings,
} from "@/lib/checkoutSettings";

import { HomeClient } from "./HomeClient";

export const instant = false;

export default async function HomePage() {
  await connection();
  const [products, categories, checkout, contacts] = await Promise.all([
    getProductsFromDb(),
    getCategoriesFromDb(),
    getCheckoutSettings(),
    listActiveStoreContacts(),
  ]);
  const effectiveCheckout: CheckoutSettings = {
    ...checkout,
    pixGatewayEnabled: checkout.pixGatewayEnabled && gatewayIsConfigured(),
  };
  return (
    <HomeClient
      products={products}
      categories={categories}
      checkout={effectiveCheckout}
      contacts={contacts}
      fallbackPhone={storeInfo.whatsapp}
    />
  );
}

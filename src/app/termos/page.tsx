import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

import { listActiveStoreContacts } from "@/lib/contactStore";
import { defaultStoreContact, whatsappUrl } from "@/domain/store-contacts";
import { storeInfo } from "@/lib/storeInfo";

export const instant = false;

const GLASS =
  "rounded-[22px] border border-white/70 bg-white/55 p-5 shadow-[0_14px_45px_-24px_rgba(59,35,22,0.35)] backdrop-blur-xl sm:p-6";

export default async function TermosPage() {
  const contacts = await listActiveStoreContacts();
  const whatsappHref = whatsappUrl(
    defaultStoreContact(contacts)?.phone || storeInfo.whatsapp,
    "Olá! Gostaria de atendimento."
  );

  return (
    <main className="relative min-h-screen bg-cream px-4 py-8 text-espresso sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(197,143,112,0.20), transparent 38%), radial-gradient(circle at 88% 88%, rgba(168,111,80,0.12), transparent 42%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-latte px-4 py-2 text-[11px] font-semibold text-mocha transition-colors hover:border-rosegold hover:text-espresso"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar para a loja
        </Link>

        <header className="mt-6">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-copper uppercase">
            Loja Status
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold">Termos de uso</h1>
          <p className="mt-2 text-xs text-muted">Última atualização: 05/12/2026</p>
        </header>

        <div className="mt-6 space-y-4">
          <section className={GLASS}>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-copper" />
              <h2 className="font-serif text-xl font-semibold">1. Sobre este site</h2>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              Este site é uma vitrine da Loja Status, loja multimarca com mais de 40 anos em São
              Francisco de Assis/RS. A navegação é gratuita e não exige cadastro. As informações
              sobre produtos, preços e disponibilidade são fornecidas pela loja e podem ser
              alteradas a qualquer momento.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">2. Como as compras funcionam</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              A sacola montada no site é um resumo da sua intenção de compra — não é uma cobrança
              automática nem um pedido fechado. O pedido só é confirmado após o atendimento via
              WhatsApp, quando a loja confirma disponibilidade, valor do frete e forma de
              pagamento. O código MS-xxxx identifica o pedido em todo o atendimento.
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              Os preços exibidos podem sofrer ajustes até a confirmação. A loja não realiza
              cobranças recorrentes nem assinaturas.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">3. Produtos e disponibilidade</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              Buscamos manter as fotos, cores, medidas e estoques atualizados. Ainda assim, podem
              ocorrer divergências entre a imagem e o produto físico, ou esgotamento entre a
              visualização e a confirmação. Nesses casos, a loja entrará em contato para oferecer
              alternativa ou cancelar o pedido, com devolução de eventuais valores pagos.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">4. Propriedade intelectual</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              O nome, o logotipo, os textos e as imagens deste site pertencem à Loja Status ou às
              marcas representadas e não podem ser copiados, reproduzidos ou usados para outros
              fins sem autorização.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">5. Privacidade e dados</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              O tratamento dos seus dados segue a{" "}
              <Link href="/politicas" className="font-semibold text-copper underline">
                Política de Privacidade
              </Link>
              . Coletamos apenas as informações necessárias ao atendimento, entrega e emissão de
              nota fiscal.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">6. Alterações nestes termos</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              Estes termos podem ser atualizados para refletir mudanças na operação ou na
              legislação aplicável. A data de atualização no topo indica a versão vigente.
            </p>
          </section>

          <section className={GLASS}>
            <h2 className="font-serif text-xl font-semibold">7. Contato</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-mocha">
              Dúvidas sobre estes termos podem ser enviadas pelo WhatsApp ou pelo e-mail abaixo.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-[11px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
              >
                Falar no WhatsApp
              </a>
              {storeInfo.email && (
                <a
                  href={`mailto:${storeInfo.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-latte px-4 py-2 text-[11px] font-semibold text-mocha transition-colors hover:border-rosegold"
                >
                  Enviar e-mail
                </a>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

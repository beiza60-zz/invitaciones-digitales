"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookmarkCheck,
  ExternalLink,
  FileSpreadsheet,
  FolderHeart,
  MessageCircle,
  Monitor,
  SlidersHorizontal,
  Smartphone,
  X,
} from "lucide-react";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import { resolveWhatsAppOrder } from "@/data/site-config";
import type { CatalogProduct, InvitationContentData } from "@/types/domain";
import { cn } from "@/lib/utils";
import { ClientPublishModal, type SavedClientMeta } from "./ClientPublishModal";
import { InvitationFullEditorPanel } from "./InvitationFullEditorPanel";
import { InvitationRenderer } from "./InvitationRenderer";

interface InvitationPreviewWorkbenchProps {
  initialData: InvitationContentData;
  product?: CatalogProduct;
  savedClientMeta?: SavedClientMeta;
}

export function InvitationPreviewWorkbench({
  initialData,
  product,
  savedClientMeta,
}: InvitationPreviewWorkbenchProps) {
  const [viewportMode, setViewportMode] = useState<"mobile" | "desktop">("mobile");
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [clientMeta, setClientMeta] = useState<SavedClientMeta | undefined>(savedClientMeta);

  const [editableData, setEditableData] = useState<InvitationContentData>(initialData);

  const productTitle = product?.nombre ?? editableData.tituloPrincipal;
  const whatsappAction = resolveWhatsAppOrder(
    `Hola, probé la vista previa de "${productTitle}" (${
      product?.eventoNombre ?? editableData.eventoSlug
    } · Estilo ${product?.estilo ?? editableData.estiloNombre}) y quiero solicitar su personalización.`,
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#1E1B18] text-marfil">
      {/* Barra superior compacta y 100% responsive desde 320px */}
      <header className="sticky top-0 z-40 border-b border-champagne/20 bg-[#181513]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/vista-previa"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-marfil/15 px-3 py-1.5 text-xs text-marfil/90 transition-colors hover:border-champagne hover:text-champagne"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Catálogo
            </Link>
            <div className="min-w-0 hidden sm:block">
              <p className="truncate text-[10px] uppercase tracking-[0.2em] text-champagne">
                {product?.eventoNombre ?? editableData.eventoSlug} · Estilo{" "}
                {product?.estilo ?? editableData.estiloNombre}
              </p>
              <h1 className="truncate font-serif text-base text-marfil lg:text-lg">
                {productTitle}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Conmutador visible desde tablet/escritorio; en móvil ya se visualiza nativo */}
            <div className="hidden rounded-full border border-champagne/25 bg-[#26221E] p-0.5 md:inline-flex">
              <button
                type="button"
                onClick={() => setViewportMode("mobile")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  viewportMode === "mobile"
                    ? "bg-champagne text-[#181513]"
                    : "text-marfil/70 hover:text-marfil",
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Móvil (390px)
              </button>
              <button
                type="button"
                onClick={() => setViewportMode("desktop")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  viewportMode === "desktop"
                    ? "bg-champagne text-[#181513]"
                    : "text-marfil/70 hover:text-marfil",
                )}
              >
                <Monitor className="h-3.5 w-3.5" />
                Escritorio
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCustomizerOpen((prev) => !prev)}
              className={cn(
                "inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors",
                customizerOpen
                  ? "border-champagne bg-champagne/15 text-champagne"
                  : "border-marfil/20 text-marfil/90 hover:border-champagne",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Editar datos</span>
            </button>

            <button
              type="button"
              onClick={() => setPublishModalOpen(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-champagne px-3.5 py-1.5 text-xs font-medium text-[#181513] transition-colors hover:bg-gold-soft"
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>{clientMeta ? "Actualizar clienta" : "Guardar clienta"}</span>
            </button>

            <Link
              href={`/invitacion/${editableData.slug}`}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-marfil/20 px-3 py-1.5 text-xs text-marfil/85 transition-colors hover:border-champagne lg:inline-flex"
            >
              Enlace público
              <ExternalLink className="h-3 w-3" />
            </Link>

            <Link
              href={`/registros/${editableData.slug}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-marfil/20 px-3 py-1.5 text-xs text-marfil/90 transition-colors hover:border-champagne"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-champagne" />
              <span className="hidden sm:inline">Excel / Invitados</span>
            </Link>

            <Link
              href="/panel"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-marfil/20 px-3 py-1.5 text-xs text-marfil/90 transition-colors hover:border-champagne xl:inline-flex"
            >
              <FolderHeart className="h-3.5 w-3.5 text-champagne" />
              Mis clientas
            </Link>

            <button
              type="button"
              onClick={() => setOrderModalOpen(true)}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-champagne/40 px-3 py-1.5 text-xs text-champagne transition-colors hover:bg-champagne/10 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Solicitar
            </button>
          </div>
        </div>

        {/* Carrusel horizontal para cambiar entre los 8 diseños */}
        <div className="border-t border-marfil/8 bg-[#141210] px-3 py-2 sm:px-6">
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto">
            {OFFICIAL_CATALOG.map((item) => {
              const active = item.slug === initialData.productoSlug;
              return (
                <Link
                  key={item.slug}
                  href={item.rutaDemo}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-[11px] transition-colors",
                    active
                      ? "bg-marfil font-medium text-carbon"
                      : "text-marfil/70 hover:bg-marfil/10 hover:text-marfil",
                  )}
                >
                  {item.nombre}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Visor: borde a borde en móvil real (< md), marco realista en escritorio */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 md:flex-row md:items-start md:justify-center md:px-4 md:py-8">
        {customizerOpen && (
          <InvitationFullEditorPanel
            data={editableData}
            initialData={initialData}
            onChange={setEditableData}
            onReset={() => setEditableData(initialData)}
          />
        )}

        <div className="flex w-full flex-1 justify-center">
          <div
            className={cn(
              "w-full overflow-hidden transition-all duration-300",
              viewportMode === "mobile"
                ? "md:max-w-[390px] md:rounded-[2.5rem] md:border md:border-champagne/30 md:shadow-[0_35px_90px_-25px_rgba(0,0,0,0.85)] md:ring-8 md:ring-[#2B2723]"
                : "md:max-w-5xl md:rounded-2xl md:border md:border-champagne/30 md:shadow-[0_35px_90px_-25px_rgba(0,0,0,0.85)]",
            )}
          >
            <InvitationRenderer data={editableData} />
          </div>
        </div>
      </div>

      {publishModalOpen && (
        <ClientPublishModal
          editableData={editableData}
          savedClientMeta={clientMeta}
          onPublished={(saved) => {
            setClientMeta({
              slug: saved.slug,
              clienteNombre: saved.clienteNombre,
              clienteTelefono: saved.clienteTelefono,
              notasPedido: saved.notasPedido,
            });
            setEditableData(saved.contenido);
          }}
          onClose={() => setPublishModalOpen(false)}
        />
      )}

      {/* Modal de solicitud hacia WhatsApp */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-champagne/35 bg-marfil p-6 text-carbon sm:p-7"
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setOrderModalOpen(false)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-carbon/15 text-carbon/70 hover:text-carbon"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10px] uppercase tracking-[0.24em] text-gold-deep">
              Solicitud de Personalización
            </p>
            <h2 className="mt-2 font-serif text-3xl text-carbon">{productTitle}</h2>
            <p className="mt-1 text-xs text-ink-muted">
              {product?.eventoNombre} · Estilo {product?.estilo} ·{" "}
              {product?.precioConfigurable.etiqueta ?? "Precio configurable"}
            </p>

            <div className="mt-5 rounded-2xl border border-arena bg-blanco p-4 text-xs text-ink-secondary">
              <p className="font-medium text-carbon">Mensaje preparado para WhatsApp:</p>
              <p className="mt-1.5 italic leading-relaxed">
                “{whatsappAction.mensajePreparado}”
              </p>
            </div>

            {whatsappAction.configurado && whatsappAction.url ? (
              <a
                href={whatsappAction.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-carbon px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-marfil hover:bg-borgona"
              >
                <MessageCircle className="h-4 w-4" />
                Continuar en WhatsApp
              </a>
            ) : (
              <div className="mt-5 rounded-2xl border border-champagne/45 bg-arena/60 p-4 text-xs text-carbon">
                <p className="font-semibold">WhatsApp comercial provisional</p>
                <p className="mt-1 text-ink-secondary">
                  {whatsappAction.etiquetaEstado}. Cuando configures tu número en{" "}
                  <code className="font-mono text-[11px]">src/data/site-config.ts</code>,
                  este botón abrirá WhatsApp directamente con el mensaje de pedido.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

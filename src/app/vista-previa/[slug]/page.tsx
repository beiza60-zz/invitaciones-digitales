import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import {
  DEMO_INVITATIONS_BY_SLUG,
  getDemoInvitationBySlug,
} from "@/data/invitations-demo";
import { readCustomInvitationBySlug } from "@/lib/storage/custom-invitations";
import { InvitationPreviewWorkbench } from "@/components/invitations/InvitationPreviewWorkbench";

export function generateStaticParams() {
  return Object.keys(DEMO_INVITATIONS_BY_SLUG).map((slug) => ({ slug }));
}

async function PreviewLoader({
  slug,
  searchParams,
}: {
  slug: string;
  searchParams: Promise<{ editar?: string }>;
}) {
  await connection();
  const demo = getDemoInvitationBySlug(slug);
  const query = await searchParams;
  const editSlug = typeof query?.editar === "string" ? query.editar.trim() : "";
  const saved = editSlug
    ? await readCustomInvitationBySlug(editSlug)
    : demo
      ? null
      : await readCustomInvitationBySlug(slug);

  const initialData = saved?.contenido ?? demo;
  if (!initialData) notFound();

  const product = OFFICIAL_CATALOG.find(
    (item) => item.slug === initialData.productoSlug,
  );

  return (
    <InvitationPreviewWorkbench
      initialData={initialData}
      product={product}
      savedClientMeta={
        saved
          ? {
              slug: saved.slug,
              clienteNombre: saved.clienteNombre,
              clienteTelefono: saved.clienteTelefono,
              notasPedido: saved.notasPedido,
            }
          : undefined
      }
    />
  );
}

export default async function PreviewSlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ editar?: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#1E1B18] text-xs uppercase tracking-[0.22em] text-champagne">
          Cargando editor de invitación...
        </div>
      }
    >
      <PreviewLoader slug={slug} searchParams={searchParams} />
    </Suspense>
  );
}

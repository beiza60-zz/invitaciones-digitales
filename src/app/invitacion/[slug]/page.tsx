import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { InvitationRenderer } from "@/components/invitations/InvitationRenderer";
import {
  DEMO_INVITATIONS_BY_SLUG,
  getDemoInvitationBySlug,
} from "@/data/invitations-demo";
import { readCustomInvitationBySlug } from "@/lib/storage/custom-invitations";

export function generateStaticParams() {
  return Object.keys(DEMO_INVITATIONS_BY_SLUG).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getDemoInvitationBySlug(slug);
  if (!data) {
    return {
      title: "Invitación Digital · Detalles del Evento",
      description:
        "Abre esta invitación digital para ver horarios, ubicación y confirmar asistencia.",
    };
  }
  return {
    title: `${data.tituloPrincipal} · ${data.subtituloProtagonista}`,
    description: `${data.fechaLegible} · ${data.ubicacion.recinto}`,
  };
}

async function ResolvedInvitation({ slug }: { slug: string }) {
  await connection();
  const custom = await readCustomInvitationBySlug(slug);
  const data = custom?.contenido ?? getDemoInvitationBySlug(slug);
  if (!data) notFound();

  return <InvitationRenderer data={data} />;
}

/**
 * Ruta pública individual de cada invitación digital (solo lectura + confirmación RSVP).
 * Resuelve tanto las invitaciones personalizadas guardadas para cada clienta como las de demo.
 */
export default async function PublicInvitationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="min-h-screen">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#F7EFF6] text-xs uppercase tracking-[0.22em] text-[#68377B]">
            Cargando invitación...
          </div>
        }
      >
        <ResolvedInvitation slug={slug} />
      </Suspense>
    </main>
  );
}

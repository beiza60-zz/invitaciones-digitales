import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuestRecordsDashboard } from "@/components/invitations/GuestRecordsDashboard";
import { DEMO_INVITATIONS_BY_SLUG, getDemoInvitationBySlug } from "@/data/invitations-demo";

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
  return {
    title: data
      ? `Invitados y Excel · ${data.tituloPrincipal}`
      : `Registros · ${slug}`,
  };
}

/**
 * Apartado dedicado por cada invitación (sin mezclar eventos) donde se actualizan
 * constantemente RSVP, música sugerida y fotografías, con descarga Excel multi-hoja.
 */
export default async function InvitationGuestRecordsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getDemoInvitationBySlug(slug);
  if (!demo && !/^[a-z0-9-]+$/.test(slug)) {
    notFound();
  }

  return (
    <GuestRecordsDashboard
      slug={slug}
      tituloInicial={demo?.tituloPrincipal ?? slug}
    />
  );
}

import type { Metadata } from "next";
import { ClientPanelDashboard } from "@/components/commercial/ClientPanelDashboard";

export const metadata: Metadata = {
  title: "Panel de Clientas · Invitaciones Digitales",
  description:
    "Administra las invitaciones personalizadas guardadas por clienta, sus enlaces públicos y su lista aislada de invitados.",
};

export default function ClientPanelPage() {
  return <ClientPanelDashboard />;
}

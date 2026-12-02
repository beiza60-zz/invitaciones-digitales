"use client";

import { MotionConfig } from "framer-motion";
import type { InvitationContentData } from "@/types/domain";
import { ButterflyDreamsExperience } from "./architectures/ButterflyDreamsExperience";
import { EditorialMuseExperience } from "./architectures/EditorialMuseExperience";
import { PearlDreamsExperience } from "./architectures/PearlDreamsExperience";
import { RomanticAtelierExperience } from "./architectures/RomanticAtelierExperience";
import { RoyalGlamourExperience } from "./architectures/RoyalGlamourExperience";
import { TianaBayouExperience } from "./architectures/TianaBayouExperience";

interface InvitationRendererProps {
  data: InvitationContentData;
}

/**
 * Registro desacoplado de arquitecturas de invitación.
 * Envuelve en `MotionConfig reducedMotion="user"` para respetar las preferencias
 * de movimiento reducido del dispositivo.
 */
export function InvitationRenderer({ data }: InvitationRendererProps) {
  const renderExperience = () => {
    if (data.arquitectura === "butterfly-dreams-editorial") {
      return <ButterflyDreamsExperience data={data} />;
    }
    if (data.arquitectura === "tiana-bayou-princess") {
      return <TianaBayouExperience data={data} />;
    }

    switch (data.coleccionSlug) {
      case "romantic-atelier":
        return <RomanticAtelierExperience data={data} />;
      case "royal-glamour":
        return <RoyalGlamourExperience data={data} />;
      case "editorial-muse":
        return <EditorialMuseExperience data={data} />;
      case "pearl-dreams":
        return <PearlDreamsExperience data={data} />;
    }
  };

  return <MotionConfig reducedMotion="user">{renderExperience()}</MotionConfig>;
}

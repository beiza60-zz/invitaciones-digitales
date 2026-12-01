import type { CommercialSiteConfig } from "@/types/domain";

/**
 * Configuración comercial centralizada.
 * NOTA: El número comercial de WhatsApp aún es provisional (vacío hasta que la
 * administradora ingrese su número definitivo de Bolivia). Cuando se asigne
 * `numeroDefinitivo` (ej. "59171234567"), todos los botones abrirán WhatsApp real.
 */
export const SITE_CONFIG: CommercialSiteConfig = {
  marca: "Invitaciones Digitales",
  esloganProvisional:
    "Invitaciones que cuentan historias. Celebraciones que merecen ser recordadas.",
  esEsloganProvisional: true,
  mercadoInicial: "Bolivia",
  whatsapp: {
    numeroDefinitivo: "",
    etiquetaProvisional:
      "Canal WhatsApp provisional de demostración (pendiente de número comercial definitivo)",
    esProvisional: true,
    mensajeBase:
      "Hola, visité Invitaciones Digitales y me gustaría solicitar información para personalizar una invitación.",
  },
  redesSociales: [
    {
      nombre: "Instagram",
      handleProvisional: "@invitacionesdigitales.bo (Provisional)",
      url: "#contacto",
      esProvisional: true,
    },
    {
      nombre: "TikTok",
      handleProvisional: "@invitacionesdigitales.bo (Provisional)",
      url: "#contacto",
      esProvisional: true,
    },
    {
      nombre: "Pinterest",
      handleProvisional: "Invitaciones Digitales Studio (Provisional)",
      url: "#contacto",
      esProvisional: true,
    },
  ],
};

export interface WhatsAppOrderResolution {
  configurado: boolean;
  esProvisional: boolean;
  url: string | null;
  etiquetaEstado: string;
  mensajePreparado: string;
}

/**
 * Resuelve el estado del enlace de pedido hacia WhatsApp sin inventar ni exponer
 * un número comercial falso cuando aún no fue configurado el número definitivo.
 */
export function resolveWhatsAppOrder(
  customMessage?: string,
): WhatsAppOrderResolution {
  const mensajePreparado =
    customMessage?.trim() || SITE_CONFIG.whatsapp.mensajeBase;
  const cleanNumber = SITE_CONFIG.whatsapp.numeroDefinitivo.replace(/\D/g, "");

  if (cleanNumber.length >= 8) {
    return {
      configurado: true,
      esProvisional: false,
      url: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(mensajePreparado)}`,
      etiquetaEstado: "Contacto directo por WhatsApp",
      mensajePreparado,
    };
  }

  return {
    configurado: false,
    esProvisional: true,
    url: null,
    etiquetaEstado: SITE_CONFIG.whatsapp.etiquetaProvisional,
    mensajePreparado,
  };
}

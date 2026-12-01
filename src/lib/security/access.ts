/**
 * Access boundary definitions separating public invitation experiences
 * (read-only + RSVP submission) from private administration operations.
 */

export type AccessScope = "public:invitation" | "admin:platform";

export interface PublicInvitationCapabilities {
  canView: true;
  canSubmitRsvp: true;
  canEditContent: false;
  canManageMedia: false;
  canPublish: false;
}

export const PUBLIC_INVITATION_CAPABILITIES: PublicInvitationCapabilities = {
  canView: true,
  canSubmitRsvp: true,
  canEditContent: false,
  canManageMedia: false,
  canPublish: false,
};

export interface AdminSessionContext {
  userId: string;
  email: string;
  role: "admin";
}

/** Guards future admin server actions and route handlers. */
export function assertAdminSession(
  session: AdminSessionContext | null | undefined,
): asserts session is AdminSessionContext {
  if (!session || session.role !== "admin") {
    throw new Error(
      "Acceso denegado: operación reservada para la administradora.",
    );
  }
}

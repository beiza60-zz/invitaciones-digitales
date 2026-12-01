import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getDemoInvitationBySlug } from "@/data/invitations-demo";
import { readCustomInvitationBySlug } from "@/lib/storage/custom-invitations";
import { resolveDataSubdir } from "@/lib/storage/data-dir";

export interface GuestRsvpRecord {
  id: string;
  nombre: string;
  asiste: "si" | "no";
  pases: number;
  notas: string;
  creadoEn: string;
}

export interface GuestSongRecord {
  id: string;
  cancion: string;
  artista: string;
  invitado: string;
  creadoEn: string;
}

export interface GuestPhotoRecord {
  id: string;
  nombreArchivo: string;
  tamanoBytes: number;
  url: string;
  estado: string;
  creadoEn: string;
}

export interface InvitationGuestRecords {
  slug: string;
  titulo: string;
  actualizadoEn: string;
  rsvps: GuestRsvpRecord[];
  canciones: GuestSongRecord[];
  fotos: GuestPhotoRecord[];
}

function getRecordsDir(): string {
  return resolveDataSubdir("guest-records");
}

export function sanitizeInvitationSlug(rawSlug: string): string | null {
  const clean = rawSlug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(clean) || clean.length < 2 || clean.length > 80) {
    return null;
  }
  return clean;
}

function getFilePath(slug: string): string {
  const dir = getRecordsDir();
  mkdirSync(dir, { recursive: true });
  return join(dir, `${slug}.json`);
}

function createEmptyRecords(slug: string): InvitationGuestRecords {
  const custom = readCustomInvitationBySlug(slug);
  const demo = getDemoInvitationBySlug(slug);
  return {
    slug,
    titulo: custom?.contenido.tituloPrincipal ?? demo?.tituloPrincipal ?? slug,
    actualizadoEn: new Date().toISOString(),
    rsvps: [],
    canciones: [],
    fotos: [],
  };
}

export function readInvitationGuestRecords(
  rawSlug: string,
): InvitationGuestRecords | null {
  const slug = sanitizeInvitationSlug(rawSlug);
  if (!slug) return null;

  const filePath = getFilePath(slug);
  try {
    const content = readFileSync(filePath, "utf8");
    const parsed = JSON.parse(content) as Partial<InvitationGuestRecords>;
    const custom = readCustomInvitationBySlug(slug);
    const demo = getDemoInvitationBySlug(slug);
    return {
      slug,
      titulo:
        parsed.titulo ||
        custom?.contenido.tituloPrincipal ||
        demo?.tituloPrincipal ||
        slug,
      actualizadoEn: parsed.actualizadoEn || new Date().toISOString(),
      rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
      canciones: Array.isArray(parsed.canciones) ? parsed.canciones : [],
      fotos: Array.isArray(parsed.fotos) ? parsed.fotos : [],
    };
  } catch {
    return createEmptyRecords(slug);
  }
}

function saveInvitationGuestRecords(records: InvitationGuestRecords): void {
  const filePath = getFilePath(records.slug);
  records.actualizadoEn = new Date().toISOString();
  writeFileSync(filePath, JSON.stringify(records, null, 2), "utf8");
}

export function appendGuestRsvp(
  rawSlug: string,
  payload: {
    nombre: string;
    asiste: "si" | "no";
    pases: number;
    notas?: string;
  },
): InvitationGuestRecords | null {
  const current = readInvitationGuestRecords(rawSlug);
  if (!current) return null;

  const entry: GuestRsvpRecord = {
    id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    nombre: payload.nombre.trim().slice(0, 120),
    asiste: payload.asiste === "no" ? "no" : "si",
    pases:
      payload.asiste === "no"
        ? 0
        : Math.max(1, Math.min(25, Math.round(Number(payload.pases) || 1))),
    notas: (payload.notas ?? "").trim().slice(0, 400),
    creadoEn: new Date().toISOString(),
  };

  current.rsvps.unshift(entry);
  saveInvitationGuestRecords(current);
  return current;
}

export function appendGuestSong(
  rawSlug: string,
  payload: { cancion: string; artista?: string; invitado?: string },
): InvitationGuestRecords | null {
  const current = readInvitationGuestRecords(rawSlug);
  if (!current) return null;

  const cancion = payload.cancion.trim().slice(0, 140);
  const artista = (payload.artista ?? "").trim().slice(0, 120);
  const invitado = (payload.invitado ?? "").trim().slice(0, 120);

  const duplicate = current.canciones.some(
    (item) =>
      item.cancion.toLowerCase() === cancion.toLowerCase() &&
      item.artista.toLowerCase() === artista.toLowerCase() &&
      item.invitado.toLowerCase() === invitado.toLowerCase(),
  );
  if (!duplicate) {
    current.canciones.unshift({
      id: `song-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      cancion,
      artista,
      invitado,
      creadoEn: new Date().toISOString(),
    });
    saveInvitationGuestRecords(current);
  }
  return current;
}

export function appendGuestPhotos(
  rawSlug: string,
  items: {
    nombreArchivo: string;
    tamanoBytes: number;
    url?: string;
    estado?: string;
  }[],
): InvitationGuestRecords | null {
  const current = readInvitationGuestRecords(rawSlug);
  if (!current) return null;

  const now = new Date().toISOString();
  const nextPhotos: GuestPhotoRecord[] = items.slice(0, 10).map((it) => ({
    id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    nombreArchivo: it.nombreArchivo.trim().slice(0, 140),
    tamanoBytes: Math.max(0, Math.round(Number(it.tamanoBytes) || 0)),
    url: (it.url ?? "").trim().slice(0, 400),
    estado: (it.estado ?? "Pendiente de almacenamiento Cloudinary")
      .trim()
      .slice(0, 120),
    creadoEn: now,
  }));

  current.fotos.unshift(...nextPhotos);
  saveInvitationGuestRecords(current);
  return current;
}

function escapeXml(value: string | number): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDateLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("es-BO", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(d);
}

function buildWorksheet(
  name: string,
  headers: string[],
  rows: (string | number)[][],
): string {
  const renderCell = (val: string | number, styleId?: string) => {
    const isNum = typeof val === "number";
    const sAttr = styleId ? ` ss:StyleID="${styleId}"` : "";
    return `<Cell${sAttr}><Data ss:Type="${isNum ? "Number" : "String"}">${escapeXml(val)}</Data></Cell>`;
  };

  const headerXml = `<Row>${headers.map((h) => renderCell(h, "Header")).join("")}</Row>`;
  const bodyXml =
    rows.length > 0
      ? rows
          .map(
            (row) =>
              `<Row>${row.map((cell) => renderCell(cell)).join("")}</Row>`,
          )
          .join("")
      : `<Row>${renderCell("Sin registros todavía en esta sección")}</Row>`;

  return `<Worksheet ss:Name="${escapeXml(name)}"><Table>${headerXml}${bodyXml}</Table></Worksheet>`;
}

/**
 * Genera un libro Excel multi-hoja (.xls SpreadsheetML) exclusivo de esta invitación
 * con 3 hojas separadas: Confirmaciones_RSVP, Musica_Sugerida y Fotos_Invitados.
 */
export function buildExcelWorkbookXml(records: InvitationGuestRecords): string {
  const rsvpRows = records.rsvps.map((r) => [
    r.nombre,
    r.asiste === "si" ? "Asistirá" : "No podrá asistir",
    r.pases,
    r.notas || "-",
    formatDateLocal(r.creadoEn),
  ]);

  const songRows = records.canciones.map((c) => [
    c.cancion,
    c.artista || "-",
    c.invitado || "Anónimo",
    formatDateLocal(c.creadoEn),
  ]);

  const photoRows = records.fotos.map((f) => [
    f.nombreArchivo,
    Math.round(f.tamanoBytes / 1024),
    f.estado,
    f.url || "-",
    formatDateLocal(f.creadoEn),
  ]);

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<?mso-application progid="Excel.Sheet"?>`,
    `<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"`,
    ` xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">`,
    `<Styles>`,
    `<Style ss:ID="Header"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#4A2559" ss:Pattern="Solid"/></Style>`,
    `</Styles>`,
    buildWorksheet(
      "Confirmaciones RSVP",
      [
        "Invitado / Familia",
        "Estado",
        "Cantidad de pases",
        "Notas",
        "Fecha registro",
      ],
      rsvpRows,
    ),
    buildWorksheet(
      "Musica Sugerida",
      [
        "Nombre de la música",
        "Artista (opcional)",
        "Sugerido por (opcional)",
        "Fecha registro",
      ],
      songRows,
    ),
    buildWorksheet(
      "Fotos Invitados",
      ["Archivo", "Tamaño (KB)", "Estado", "URL", "Fecha registro"],
      photoRows,
    ),
    `</Workbook>`,
  ].join("\n");
}

function escapeCsvCell(val: string | number): string {
  const s = String(val).replaceAll('"', '""');
  return `"${s}"`;
}

export function buildCsvForSection(
  records: InvitationGuestRecords,
  section: "rsvp" | "canciones" | "fotos",
): string {
  let headers: string[] = [];
  let rows: (string | number)[][] = [];

  if (section === "rsvp") {
    headers = ["Invitado", "Estado", "Pases", "Notas", "Fecha"];
    rows = records.rsvps.map((r) => [
      r.nombre,
      r.asiste === "si" ? "Asistirá" : "No asistirá",
      r.pases,
      r.notas,
      formatDateLocal(r.creadoEn),
    ]);
  } else if (section === "canciones") {
    headers = ["Música", "Artista (opcional)", "Invitado (opcional)", "Fecha"];
    rows = records.canciones.map((c) => [
      c.cancion,
      c.artista || "-",
      c.invitado || "-",
      formatDateLocal(c.creadoEn),
    ]);
  } else {
    headers = ["Archivo", "Tamaño KB", "Estado", "URL", "Fecha"];
    rows = records.fotos.map((f) => [
      f.nombreArchivo,
      Math.round(f.tamanoBytes / 1024),
      f.estado,
      f.url || "-",
      formatDateLocal(f.creadoEn),
    ]);
  }

  const lines = [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((r) => r.map(escapeCsvCell).join(",")),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}

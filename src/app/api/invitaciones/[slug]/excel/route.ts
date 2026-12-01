import { NextRequest, NextResponse } from "next/server";
import {
  buildCsvForSection,
  buildExcelWorkbookXml,
  readInvitationGuestRecords,
} from "@/lib/storage/guest-records";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const records = await readInvitationGuestRecords(slug);
  if (!records) {
    return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
  }

  const formato = req.nextUrl.searchParams.get("formato");
  const seccion = req.nextUrl.searchParams.get("seccion");

  if (formato === "csv") {
    const validSection =
      seccion === "canciones" || seccion === "fotos" ? seccion : "rsvp";
    const csv = buildCsvForSection(records, validSection);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="invitados-${records.slug}-${validSection}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  const workbookXml = buildExcelWorkbookXml(records);
  return new NextResponse(workbookXml, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.ms-excel; charset=utf-8",
      "Content-Disposition": `attachment; filename="invitados-${records.slug}.xls"`,
      "Cache-Control": "no-store",
    },
  });
}

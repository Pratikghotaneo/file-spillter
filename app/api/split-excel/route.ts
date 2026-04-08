import { NextRequest } from "next/server";
import { splitByProgram, createWorkbook } from "@/lib/excel";
import * as XLSX from "xlsx";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return new Response("No file uploaded", { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const workbook = XLSX.read(buffer, { type: "buffer" });

    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const jsonData = XLSX.utils.sheet_to_json(sheet);

    if (!jsonData.length) {
      return new Response("Empty file", { status: 400 });
    }

    // 🔥 Split logic
    const grouped = splitByProgram(jsonData);

    // 🔥 Create workbook
    const newWorkbook = createWorkbook(grouped);

    const output = XLSX.write(newWorkbook, {
      type: "buffer",
      bookType: "xlsx",
    });

    return new Response(output, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename=split.xlsx`,
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response("Error processing file", { status: 500 });
  }
}
import * as XLSX from "xlsx";

// ✅ Split data by Program Name
export function splitByProgram(data: any[]) {
  const grouped: Record<string, any[]> = {};

  for (const row of data) {
    const key = (row["Program Name"] || "Unknown").toString().trim();

    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(row);
  }

  return grouped;
}

// ✅ Clean sheet names
function sanitizeSheetName(name: string) {
  return name
    .replace(/[\[\]\*\?\/\\]/g, "")
    .replace(/\|/g, "")
    .trim();
}

// ✅ Create workbook with unique sheet names
export function createWorkbook(groupedData: Record<string, any[]>) {
  const workbook = XLSX.utils.book_new();
  const usedNames = new Set<string>();

  for (const program in groupedData) {
    const sheet = XLSX.utils.json_to_sheet(groupedData[program]);

    let baseName = sanitizeSheetName(program || "Unknown");

    baseName = baseName.substring(0, 25);

    let finalName = baseName;
    let counter = 1;

    while (usedNames.has(finalName)) {
      finalName = `${baseName}_${counter}`;
      counter++;
    }

    usedNames.add(finalName);

    XLSX.utils.book_append_sheet(workbook, sheet, finalName);
  }

  return workbook;
}
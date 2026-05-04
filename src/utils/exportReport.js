import jsPDF from "jspdf";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

function formatReport(data) {
  return JSON.stringify(data, null, 2);
}

export async function exportReport(filename, data, format) {
  const content = formatReport(data);
  const baseName = filename.replace(/\.[^/.]+$/, "");

  if (format === "json") {
    downloadFile(`${baseName}.json`, content, "application/json");
  }

  if (format === "txt") {
    downloadFile(`${baseName}.txt`, content, "text/plain");
  }

  if (format === "pdf") {
    const pdf = new jsPDF();
    const lines = pdf.splitTextToSize(content, 180);

    pdf.setFontSize(12);
    pdf.text(lines, 10, 15);
    pdf.save(`${baseName}.pdf`);
  }

  if (format === "docx") {
    const doc = new Document({
      sections: [
        {
          children: content.split("\n").map(
            (line) =>
              new Paragraph({
                children: [new TextRun(line)],
              })
          ),
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${baseName}.docx`);
  }
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
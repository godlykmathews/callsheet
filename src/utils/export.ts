import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

import type { CallSheet } from "../types";
import { formatTime, sortByTime } from "./time";

export const exportCallSheetPDF = (data: CallSheet): void => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  const primary = "#904F7D";
  const accent = "#F8EFF5";
  const dark = "#1C2D40";
  const muted = "#64748B";
  const border = "#E2E8F0";

  const sortedCast = sortByTime(data.cast, (member) => member.callTime);

  const sortedScenes = sortByTime(data.scenes, (scene) => scene.time);

  const formattedDate = new Date(
    `${data.date}T00:00:00`
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Header
  doc.setFillColor(primary);
  doc.rect(0, 0, pageWidth, 4, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(dark);
  doc.text("Call Sheet", margin, 22);

  // Shoot date
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(muted);
  doc.text(formattedDate, margin, 32);

  // Location
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(dark);

  const locationLines = doc.splitTextToSize(
    data.location,
    contentWidth
  );

  doc.text(locationLines, margin, 41);

  let currentY = 41 + locationLines.length * 6 + 4;

  // General Call Time
  doc.setFillColor(accent);

  doc.roundedRect(
    margin,
    currentY,
    contentWidth,
    25,
    3,
    3,
    "F"
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(primary);

  doc.text("GENERAL CALL TIME", margin + 5, currentY + 9);

  doc.setFontSize(20);

  doc.text(
    formatTime(data.generalCallTime),
    margin + 5,
    currentY + 19
  );

  currentY += 37;

  // Check available page space
  const ensureSpace = (requiredHeight: number) => {
    if (currentY + requiredHeight > pageHeight - 20) {
      doc.addPage();
      currentY = 20;
    }
  };

  // Section heading
  const addSectionHeading = (title: string) => {
    ensureSpace(30);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(dark);
    doc.text(title, margin, currentY);

    currentY += 5;
  };

  // Cast section
  addSectionHeading("Cast Calls");

  if (sortedCast.length > 0) {
    autoTable(doc, {
      startY: currentY,

      head: [["Actor", "Character", "Call Time"]],

      body: sortedCast.map((member) => [
        member.name,
        member.character,
        formatTime(member.callTime),
      ]),

      theme: "plain",

      margin: {
        top: 15,
        left: margin,
        right: margin,
        bottom: 20,
      },

      styles: {
        font: "helvetica",
        fontSize: 11,
        cellPadding: 4,
        textColor: dark,
        lineColor: border,
        lineWidth: 0.1,
        overflow: "linebreak",
        valign: "middle",
      },

      headStyles: {
        fillColor: primary,
        textColor: "#FFFFFF",
        fontStyle: "bold",
      },

      alternateRowStyles: {
        fillColor: "#F8FAFC",
      },

      columnStyles: {
        0: {
          cellWidth: 75,
          fontStyle: "bold",
        },
        1: {
          cellWidth: 60,
        },
        2: {
          cellWidth: 45,
          halign: "center",
        },
      },

      rowPageBreak: "avoid",

      didDrawPage: ({ cursor }) => {
        if (cursor) {
          currentY = cursor.y + 12;
        }
      },
    });
  } else {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(muted);
    doc.text("No cast members assigned.", margin, currentY + 5);

    currentY += 18;
  }

  // Scenes section
  addSectionHeading("Shooting Schedule");

  if (sortedScenes.length > 0) {
    autoTable(doc, {
      startY: currentY,

      head: [["Scene No.", "Description", "Time"]],

      body: sortedScenes.map((scene) => [
        scene.sceneNumber,
        scene.description,
        formatTime(scene.time),
      ]),

      theme: "plain",

      margin: {
        top: 15,
        left: margin,
        right: margin,
        bottom: 20,
      },

      styles: {
        font: "helvetica",
        fontSize: 11,
        cellPadding: 4,
        textColor: dark,
        lineColor: border,
        lineWidth: 0.1,
        overflow: "linebreak",
        valign: "middle",
      },

      headStyles: {
        fillColor: primary,
        textColor: "#FFFFFF",
        fontStyle: "bold",
      },

      alternateRowStyles: {
        fillColor: "#F8FAFC",
      },

      columnStyles: {
        0: {
          cellWidth: 32,
          fontStyle: "bold",
          textColor: primary,
        },
        1: {
          cellWidth: 103,
        },
        2: {
          cellWidth: 45,
          halign: "center",
        },
      },

      rowPageBreak: "avoid",
    });
  } else {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(muted);
    doc.text("No scenes scheduled.", margin, currentY + 5);
  }

  // Footer and page numbers
  const totalPages = doc.getNumberOfPages();

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    doc.setDrawColor(border);
    doc.setLineWidth(0.3);

    doc.line(
      margin,
      pageHeight - 15,
      pageWidth - margin,
      pageHeight - 15
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(muted);

    doc.text(
      `Call Sheet | ${data.date}`,
      margin,
      pageHeight - 9
    );

    doc.text(
      `Page ${i} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 9,
      { align: "right" }
    );
  }

  // PDF metadata
  doc.setProperties({
    title: `Call Sheet - ${data.location}`,
    subject: `Shoot schedule for ${data.date}`,
    creator: "Call Sheet",
  });

  // Download PDF
  doc.save(`CallSheet-${data.date}.pdf`);
};
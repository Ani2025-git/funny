import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a richly styled, legal-document-inspired
 * Official Friendship Divorce Certificate PDF using jsPDF.
 */
export function generateCertificatePdf(data) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 297
  const pageH = doc.internal.pageSize.getHeight(); // 210

  // Colors
  const ivory = [250, 247, 242];
  const cream = [242, 235, 224];
  const inkBlack = [18, 18, 22];
  const mutedInk = [78, 74, 70];
  const crimson = [155, 17, 30];
  const darkCrimson = [100, 8, 18];

  // 1. Parchment Background
  doc.setFillColor(...ivory);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Subtle top/bottom header band tint
  doc.setFillColor(...cream);
  doc.rect(12, 12, pageW - 24, 34, 'F');

  // 2. Ornate Double Border (Black Outer, Dark Red Inner)
  doc.setDrawColor(...inkBlack);
  doc.setLineWidth(1.4);
  doc.rect(9, 9, pageW - 18, pageH - 18);

  doc.setDrawColor(...crimson);
  doc.setLineWidth(0.7);
  doc.rect(12, 12, pageW - 24, pageH - 24);

  doc.setDrawColor(...inkBlack);
  doc.setLineWidth(0.25);
  doc.rect(14, 14, pageW - 28, pageH - 28);

  // Corner L-ornaments in Crimson
  const drawCorner = (x, y, dx, dy) => {
    doc.setDrawColor(...crimson);
    doc.setLineWidth(1.2);
    doc.line(x, y, x + dx * 8, y);
    doc.line(x, y, x, y + dy * 8);
  };
  drawCorner(14, 14, 1, 1);
  drawCorner(pageW - 14, 14, -1, 1);
  drawCorner(14, pageH - 14, 1, -1);
  drawCorner(pageW - 14, pageH - 14, -1, -1);

  // 3. Top Metadata Row (Document ID & Date)
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...mutedInk);
  doc.text(`DOCUMENT ID: ${data.documentId}`, 19, 21);
  doc.text(`DATE: ${data.date.toUpperCase()}`, pageW - 19, 21, { align: 'right' });

  // Small broken-heart geometric emblem centered at top
  const cx = pageW / 2;
  doc.setFillColor(...crimson);
  doc.circle(cx - 2.3, 19.5, 2.4, 'F');
  doc.circle(cx + 2.3, 19.5, 2.4, 'F');
  doc.triangle(cx - 4.6, 20.3, cx + 4.6, 20.3, cx, 25.5, 'F');
  // White crack line across heart
  doc.setDrawColor(...ivory);
  doc.setLineWidth(0.7);
  doc.line(cx, 17.5, cx + 0.9, 19.6);
  doc.line(cx + 0.9, 19.6, cx - 0.8, 21.6);
  doc.line(cx - 0.8, 21.6, cx + 0.2, 24.8);

  // 4. Court Name & Main Document Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...crimson);
  doc.text(data.courtName, cx, 30, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...inkBlack);
  doc.text(data.documentTitle, cx, 39, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(9.5);
  doc.setTextColor(...mutedInk);
  doc.text(data.jurisdiction, cx, 44.2, { align: 'center' });

  // Crimson rule below header
  doc.setDrawColor(...crimson);
  doc.setLineWidth(0.6);
  doc.line(35, 48, pageW - 35, 48);

  // 5. Parties Box
  const boxY = 53;
  const boxH = 24;
  const halfW = 112;

  // Party A Card
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(210, 202, 190);
  doc.setLineWidth(0.35);
  doc.roundedRect(22, boxY, halfW, boxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...crimson);
  doc.text(data.partyA.role.toUpperCase(), 22 + halfW / 2, boxY + 6.5, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...inkBlack);
  doc.text(data.partyA.name, 22 + halfW / 2, boxY + 14.5, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(...mutedInk);
  doc.text(data.partyA.title, 22 + halfW / 2, boxY + 20, { align: 'center' });

  // Center AND badge
  doc.setFillColor(...crimson);
  doc.circle(cx, boxY + boxH / 2, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('AND', cx, boxY + boxH / 2 + 2.4, { align: 'center' });

  // Party B Card
  const rightBoxX = pageW - 22 - halfW;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(210, 202, 190);
  doc.roundedRect(rightBoxX, boxY, halfW, boxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...crimson);
  doc.text(data.partyB.role.toUpperCase(), rightBoxX + halfW / 2, boxY + 6.5, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...inkBlack);
  doc.text(data.partyB.name, rightBoxX + halfW / 2, boxY + 14.5, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(...mutedInk);
  doc.text(data.partyB.title, rightBoxX + halfW / 2, boxY + 20, { align: 'center' });

  // 6. Formal Decree Preamble & Summary Clauses
  doc.setFont('times', 'normal');
  doc.setFontSize(10.2);
  doc.setTextColor(...inkBlack);
  const preamble = `LET IT BE OFFICIALLY KNOWN that on ${data.date}, under Document ID ${data.documentId}, the friendship formerly existing between ${data.partyA.name} and ${data.partyB.name} is hereby permanently dissolved. Both parties are relieved of all emotional obligations, mandatory reply speeds, and unsolicited advice.`;
  const wrappedPreamble = doc.splitTextToSize(preamble, pageW - 48);
  doc.text(wrappedPreamble, cx, 85, { align: 'center' });

  // Final Dramatic Message Quote Box
  doc.setFillColor(...cream);
  doc.setDrawColor(...crimson);
  doc.setLineWidth(0.5);
  doc.roundedRect(24, 100, pageW - 48, 14, 1.5, 1.5, 'FD');
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(10.5);
  doc.setTextColor(...darkCrimson);
  doc.text(`"${data.finalMessage}"`, cx, 108.5, { align: 'center' });

  // 7. Signatures Section (Left 2/3) & Red Seal (Right 1/3)
  const sigBaseY = 128;

  const drawSignature = (x, y, sigText, name, roleLabel) => {
    doc.setFont('times', 'italic');
    doc.setFontSize(13.5);
    doc.setTextColor(...inkBlack);
    doc.text(sigText, x + 35, y, { align: 'center' });

    doc.setDrawColor(...inkBlack);
    doc.setLineWidth(0.35);
    doc.line(x, y + 2.5, x + 70, y + 2.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...inkBlack);
    doc.text(name, x + 35, y + 7, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...mutedInk);
    doc.text(roleLabel, x + 35, y + 10.8, { align: 'center' });
  };

  // Row 1: Party A & Party B
  drawSignature(24, sigBaseY, data.partyA.signature, data.partyA.name, data.partyA.role);
  drawSignature(110, sigBaseY, data.partyB.signature, data.partyB.name, data.partyB.role);

  // Row 2: Witness 1 & Witness 2
  drawSignature(
    24,
    sigBaseY + 26,
    data.witnesses[0].signature,
    data.witnesses[0].name,
    `Witness 1 • ${data.witnesses[0].title}`
  );
  drawSignature(
    110,
    sigBaseY + 26,
    data.witnesses[1].signature,
    data.witnesses[1].name,
    `Witness 2 • ${data.witnesses[1].title}`
  );

  // 8. Prominent Red Seal: "FRIENDSHIP TERMINATED"
  const sealX = 236;
  const sealY = 144;
  const sealR = 23;

  doc.setFillColor(248, 232, 234);
  doc.setDrawColor(...crimson);
  doc.setLineWidth(1.6);
  doc.circle(sealX, sealY, sealR, 'FD');

  doc.setLineWidth(0.5);
  doc.circle(sealX, sealY, sealR - 2.6, 'S');
  doc.circle(sealX, sealY, sealR - 8.5, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(...crimson);
  doc.text('SUPREME COURT OF FRIENDSHIP', sealX, sealY - 16.5, { align: 'center' });
  doc.text(`ID: ${data.documentId}`, sealX, sealY + 18.2, { align: 'center' });

  // Center Stamp Ribbon inside seal
  doc.setFillColor(...crimson);
  doc.roundedRect(sealX - 24, sealY - 6.5, 48, 13, 1.5, 1.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(255, 255, 255);
  doc.text('FRIENDSHIP', sealX, sealY - 0.8, { align: 'center' });
  doc.text('TERMINATED', sealX, sealY + 4.3, { align: 'center' });

  // 9. Disclaimer Footer Banner
  doc.setFillColor(...inkBlack);
  doc.rect(18, pageH - 23.5, pageW - 36, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(250, 247, 242);
  doc.text(data.disclaimer, cx, pageH - 18.3, { align: 'center' });

  doc.save(`Friendship-Divorce-Certificate-${data.documentId}.pdf`);
}

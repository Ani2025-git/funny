import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a black, burgundy, and gold printable PDF certificate
 * using jsPDF with all required details and disclaimer.
 */
export function generateCertificatePdf(info) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 297
  const pageH = doc.internal.pageSize.getHeight(); // 210
  const cx = pageW / 2;

  const deepBlack = [10, 7, 12];
  const burgundy = [79, 9, 25];
  const bloodRed = [165, 20, 34];
  const gold = [212, 175, 55];
  const softWhite = [247, 243, 238];
  const mutedText = [205, 194, 200];

  // Deep Black & Burgundy Backdrop
  doc.setFillColor(...deepBlack);
  doc.rect(0, 0, pageW, pageH, 'F');

  doc.setFillColor(...burgundy);
  doc.rect(12, 12, pageW - 24, 34, 'F');

  // Double Gold & Burgundy Borders
  doc.setDrawColor(...gold);
  doc.setLineWidth(1.5);
  doc.rect(9, 9, pageW - 18, pageH - 18);

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.rect(13, 13, pageW - 26, pageH - 26);

  // Header Metadata
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...gold);
  doc.text(`DOCUMENT ID: ${info.documentId}`, 19, 21);
  doc.text(`DATE: ${info.date.toUpperCase()}`, pageW - 19, 21, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...mutedText);
  doc.text(`${info.websiteName} — ${info.subtitle}`, cx, 27, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(23);
  doc.setTextColor(...softWhite);
  doc.text(info.documentTitle, cx, 38.5, { align: 'center' });

  // Gold horizontal divider
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.6);
  doc.line(40, 49, pageW - 40, 49);

  // Party A & Party B Cards
  const boxY = 55;
  const boxH = 24;
  const boxW = 112;

  doc.setFillColor(22, 12, 20);
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.45);
  doc.roundedRect(22, boxY, boxW, boxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...gold);
  doc.text('PARTY A (FIRST PARTY)', 22 + boxW / 2, boxY + 7, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...softWhite);
  doc.text(info.partyA, 22 + boxW / 2, boxY + 16.5, { align: 'center' });

  // Center AND badge
  doc.setFillColor(...bloodRed);
  doc.circle(cx, boxY + boxH / 2, 6.2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...softWhite);
  doc.text('AND', cx, boxY + boxH / 2 + 2.5, { align: 'center' });

  // Party B Card
  const rightX = pageW - 22 - boxW;
  doc.setFillColor(22, 12, 20);
  doc.setDrawColor(...gold);
  doc.roundedRect(rightX, boxY, boxW, boxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...gold);
  doc.text('PARTY B (SECOND PARTY)', rightX + boxW / 2, boxY + 7, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...softWhite);
  doc.text(info.partyB, rightX + boxW / 2, boxY + 16.5, { align: 'center' });

  // Formal Body Text
  doc.setFont('times', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...softWhite);
  const body = `Issued on ${info.date} under Document ID ${info.documentId}. Witnessed by ${info.witness1} and ${info.witness2}, this fictional certificate commemorates the dramatic conclusion of the ${info.websiteName} courtroom proceedings between ${info.partyA} and ${info.partyB}.`;
  doc.text(doc.splitTextToSize(body, pageW - 52), cx, 91, { align: 'center' });

  // Signature Lines
  const drawSig = (x, y, name, role) => {
    doc.setFont('times', 'italic');
    doc.setFontSize(14);
    doc.setTextColor(...gold);
    doc.text(name, x + 36, y, { align: 'center' });

    doc.setDrawColor(...softWhite);
    doc.setLineWidth(0.35);
    doc.line(x, y + 2.8, x + 72, y + 2.8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...softWhite);
    doc.text(name, x + 36, y + 7.5, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...mutedText);
    doc.text(role, x + 36, y + 11.4, { align: 'center' });
  };

  drawSig(24, 122, info.partyA, 'Party A');
  drawSig(110, 122, info.partyB, 'Party B');
  drawSig(24, 150, info.witness1, 'Witness 1');
  drawSig(110, 150, info.witness2, 'Witness 2');

  // Decorative Red Seal
  const sealX = 236;
  const sealY = 142;
  doc.setFillColor(45, 7, 15);
  doc.setDrawColor(...bloodRed);
  doc.setLineWidth(1.6);
  doc.circle(sealX, sealY, 23, 'FD');

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.circle(sealX, sealY, 20, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(...gold);
  doc.text('OPERATION HEARTBREAK', sealX, sealY - 14.5, { align: 'center' });
  doc.text(`ID: ${info.documentId}`, sealX, sealY + 16.5, { align: 'center' });

  doc.setFillColor(...bloodRed);
  doc.roundedRect(sealX - 24, sealY - 6.5, 48, 13, 1.5, 1.5, 'F');
  doc.setFontSize(8.2);
  doc.setTextColor(...softWhite);
  doc.text('FRIENDSHIP', sealX, sealY - 0.8, { align: 'center' });
  doc.text('TERMINATED', sealX, sealY + 4.3, { align: 'center' });

  // Mandatory Fictional Disclaimer Footer
  doc.setFillColor(...burgundy);
  doc.setDrawColor(...bloodRed);
  doc.setLineWidth(0.4);
  doc.rect(18, pageH - 25, pageW - 36, 9, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...softWhite);
  doc.text(info.disclaimer, cx, pageH - 19.3, { align: 'center' });

  doc.save(`Operation-Heartbreak-Certificate-${info.documentId}.pdf`);
}

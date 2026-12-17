import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export function downloadCertificatePdf(config) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 297
  const pageH = doc.internal.pageSize.getHeight(); // 210
  const cx = pageW / 2;

  const obsidian = [10, 12, 24];
  const cardBg = [18, 22, 40];
  const roseGold = [232, 180, 184];
  const crimson = [190, 18, 60];
  const softWhite = [248, 245, 246];
  const muted = [185, 175, 185];

  // Deep obsidian backdrop
  doc.setFillColor(...obsidian);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Inner dark midnight card
  doc.setFillColor(...cardBg);
  doc.setDrawColor(...roseGold);
  doc.setLineWidth(1.2);
  doc.roundedRect(12, 12, pageW - 24, pageH - 24, 4, 4, 'FD');

  doc.setDrawColor(...crimson);
  doc.setLineWidth(0.5);
  doc.roundedRect(16, 16, pageW - 32, pageH - 32, 3, 3, 'S');

  // Top Registry ID & Verified tag
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...roseGold);
  doc.text(`REGISTRY ID: ${config.registryId}`, 24, 27);
  doc.text(`START DATE: ${config.startDateDisplay.toUpperCase()}`, pageW - 24, 27, {
    align: 'right',
  });

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(251, 113, 133);
  doc.text('OFFICIAL DIGITAL LOVE REGISTRY', cx, 42, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(...softWhite);
  doc.text('CERTIFICATE OF ETERNAL LOVE', cx, 55, { align: 'center' });

  doc.setDrawColor(...roseGold);
  doc.setLineWidth(0.6);
  doc.line(55, 62, pageW - 55, 62);

  // Couple Names
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(30);
  doc.setTextColor(...roseGold);
  doc.text(`${config.partnerA}  &  ${config.partnerB}`, cx, 85, { align: 'center' });

  doc.setFont('times', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(...softWhite);
  const statement = `This officially certifies that ${config.partnerA} and ${config.partnerB} registered their love story on ${config.startDateDisplay} under Registry ID ${config.registryId}, bound by endless laughter, shared dreams, and timeless devotion.`;
  doc.text(doc.splitTextToSize(statement, pageW - 76), cx, 104, { align: 'center' });

  // Verified Rose-Gold Seal Circle
  doc.setFillColor(35, 16, 28);
  doc.setDrawColor(...roseGold);
  doc.setLineWidth(1.2);
  doc.circle(cx, 146, 20, 'FD');

  doc.setDrawColor(...crimson);
  doc.setLineWidth(0.6);
  doc.circle(cx, 146, 16.5, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...roseGold);
  doc.text('VERIFIED', cx, 143, { align: 'center' });
  doc.text('FOREVER', cx, 148, { align: 'center' });
  doc.setFontSize(6.2);
  doc.text(config.startDateShort, cx, 153.5, { align: 'center' });

  // Signatures
  const drawSig = (x, name, label) => {
    doc.setFont('times', 'italic');
    doc.setFontSize(16);
    doc.setTextColor(...roseGold);
    doc.text(name, x, 148, { align: 'center' });

    doc.setDrawColor(...softWhite);
    doc.setLineWidth(0.35);
    doc.line(x - 36, 152, x + 36, 152);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...softWhite);
    doc.text(name, x, 158, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...muted);
    doc.text(label, x, 163, { align: 'center' });
  };

  drawSig(64, config.partnerA, 'Partner I');
  drawSig(pageW - 64, config.partnerB, 'Partner II');

  // Footer
  doc.setFont('courier', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  doc.text(
    `SEALED IN DIGITAL ARCHIVES • ${config.registryId} • SINCE ${config.startDateDisplay.toUpperCase()}`,
    cx,
    pageH - 22,
    { align: 'center' }
  );

  doc.save(`Love-Registry-Certificate-${config.registryId}.pdf`);
}

export async function downloadCertificateImage(element, registryId) {
  if (!element) return;
  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#090b16',
    useCORS: true,
  });
  const link = document.createElement('a');
  link.download = `Love-Registry-Certificate-${registryId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

import { jsPDF } from 'jspdf';
import type { ScanRecord } from '../types';

export function downloadScanReportPdf(scan: ScanRecord): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  // Header bar
  doc.setFillColor(6, 95, 70);
  doc.rect(0, 0, pageWidth, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('PlantGuard AI — Plant Health Screening Report', margin, 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const scanDateStr = new Date(scan.createdAt).toLocaleString();
  doc.text(`Scan Date: ${scanDateStr}   |   Report ID: ${scan.id.slice(0, 8).toUpperCase()}`, margin, 21);

  y = 36;
  doc.setTextColor(15, 23, 42);

  // Thumbnail + Core Metadata
  const r = scan.report;
  let metaStartX = margin;
  let metaWidth = contentWidth;

  if (scan.imageDataUrl && scan.imageDataUrl.startsWith('data:image/')) {
    try {
      const format = scan.imageDataUrl.includes('image/png') ? 'PNG' : 'JPEG';
      doc.addImage(scan.imageDataUrl, format, margin, y, 48, 36);
      metaStartX = margin + 54;
      metaWidth = contentWidth - 54;
    } catch {
      // Proceed cleanly without image if unsupported by jsPDF
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(r.plantName || 'Unknown Plant', metaStartX, y + 6);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(r.scientificName || 'Scientific name not identifiable', metaStartX, y + 12);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.text(`Health Status: ${r.healthStatus}`, metaStartX, y + 20);
  doc.text(`Suspected Condition: ${r.suspectedDisease}`, metaStartX, y + 26);
  doc.text(
    `AI Confidence: ${r.confidenceLevel}   |   Estimated Severity: ${r.severity}`,
    metaStartX,
    y + 32,
  );

  y += 44;

  // Preliminary Disclaimer Box
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(167, 243, 208);
  doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(6, 95, 70);
  doc.text('PRELIMINARY AI ESTIMATE — NOT A CONFIRMED LABORATORY DIAGNOSIS', margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(
    'Consult a local agricultural extension officer or certified agronomist before critical treatment decisions.',
    margin + 4,
    y + 11.5,
  );
  y += 23;

  // Summary
  if (r.summary) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Overview', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    const lines = doc.splitTextToSize(r.summary, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 4.8 + 5;
  }

  const addSection = (title: string, items: string[]) => {
    if (!items || items.length === 0) return;
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(6, 95, 70);
    doc.text(title, margin, y);
    y += 5.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);

    for (const item of items) {
      const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 2);
      ensureSpace(wrapped.length * 4.6 + 2);
      doc.text(wrapped, margin + 1, y);
      y += wrapped.length * 4.6 + 1.5;
    }
    y += 3;
  };

  addSection('Visible Symptoms', r.symptoms);
  addSection('Possible Causes', r.possibleCauses);
  addSection('General Treatment Recommendations', r.treatmentRecommendations);
  addSection('Organic & Non-Chemical Management', r.organicManagement);
  addSection('Prevention Methods', r.preventionTips);
  addSection('Plant Care Recommendations', r.plantCareRecommendations);
  addSection('Alternative Possibilities', r.alternativeDiagnoses);
  addSection('Additional Information Needed', r.additionalInformationNeeded);

  if (scan.followUps && scan.followUps.length > 0) {
    addSection(
      'Before-and-After Health Follow-Up Log',
      scan.followUps.map(
        (f) => `${new Date(f.createdAt).toLocaleDateString()} [${f.statusTag}]: ${f.note}`,
      ),
    );
  }

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `PlantGuard AI · Preliminary Botanical Screening Report · Page ${i} of ${totalPages}`,
      margin,
      pageHeight - 8,
    );
  }

  const safePlantSlug = (r.plantName || 'plant')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  doc.save(`plantguard-${safePlantSlug || 'report'}-${scan.id.slice(0, 6)}.pdf`);
}

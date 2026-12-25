import { jsPDF } from 'jspdf';
import { ROBOT_LOGO_SVG_STRING } from '../components/RobotLogoMark';

function loadRobotPngDataUrl(opacity = 1, width = 272, height = 392) {
  return new Promise((resolve) => {
    try {
      const svgBlob = new Blob([ROBOT_LOGO_SVG_STRING], {
        type: 'image/svg+xml;charset=utf-8',
      });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            resolve(null);
            return;
          }
          ctx.clearRect(0, 0, width, height);
          ctx.globalAlpha = opacity;
          ctx.drawImage(img, 0, 0, width, height);
          const pngUrl = canvas.toDataURL('image/png');
          URL.revokeObjectURL(url);
          resolve(pngUrl);
        } catch {
          URL.revokeObjectURL(url);
          resolve(null);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };

      img.src = url;
    } catch {
      resolve(null);
    }
  });
}

function slugifyFileName(title) {
  const cleaned = String(title || 'literatur')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 52);
  return `InfoLearn_${cleaned || 'dokumen'}.pdf`;
}

function drawPageChrome({
  doc,
  pageWidth,
  pageHeight,
  marginX,
  headerLogo,
  watermarkLogo,
  material,
}) {
  // 1. Centered semi-transparent robot watermark behind page content
  if (watermarkLogo) {
    const wmW = 86;
    const wmH = wmW * (392 / 272);
    const wmX = (pageWidth - wmW) / 2;
    const wmY = (pageHeight - wmH) / 2 + 4;
    doc.addImage(watermarkLogo, 'PNG', wmX, wmY, wmW, wmH);
  }

  // Subtle watermark brand text underneath centered logo
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(219, 234, 254);
  doc.text('INFOLEARN', pageWidth / 2, pageHeight / 2 + 72, { align: 'center' });

  // 2. Top header accent line + small crisp robot logo
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 2.5, 'F');

  if (headerLogo) {
    const logoH = 12;
    const logoW = logoH * (272 / 392);
    doc.addImage(headerLogo, 'PNG', marginX, 7.5, logoW, logoH);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('InfoLearn', marginX + 11, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Perpustakaan Digital & Pembelajaran Informatika', marginX + 11, 17.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(37, 99, 235);
  doc.text(material.format.toUpperCase(), pageWidth - marginX, 15, { align: 'right' });

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(marginX, 22, pageWidth - marginX, 22);
}

export async function generateWatermarkedPdf(material) {
  const [headerLogo, watermarkLogo] = await Promise.all([
    loadRobotPngDataUrl(1, 204, 294),
    loadRobotPngDataUrl(0.11, 408, 588),
  ]);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 20;

  drawPageChrome({
    doc,
    pageWidth,
    pageHeight,
    marginX,
    headerLogo,
    watermarkLogo,
    material,
  });

  let cursorY = 32;

  // Format badge label
  doc.setFillColor(239, 246, 255);
  doc.roundedRect(marginX, cursorY - 4.5, 36, 7, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(37, 99, 235);
  doc.text(material.format, marginX + 3, cursorY + 0.3);
  cursorY += 10;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(material.title, contentWidth);
  doc.text(titleLines, marginX, cursorY);
  cursorY += titleLines.length * 7.2 + 3;

  // Metadata card bar
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const metaItems = [
    `Penulis: ${material.author}`,
    `Tahun Terbit: ${material.year}`,
    `Kategori: ${material.category}  |  Tingkat: ${material.difficulty}`,
  ];
  if (material.pages) {
    metaItems.push(`Keterangan: ${material.pages}`);
  }
  if (material.rating) {
    metaItems.push(`Rating Pembaca: ${material.rating}/5.0`);
  }

  const metaBoxHeight = metaItems.length * 5.2 + 7;
  doc.setDrawColor(219, 234, 254);
  doc.setLineWidth(0.35);
  doc.roundedRect(marginX, cursorY, contentWidth, metaBoxHeight, 2.5, 2.5, 'S');
  metaItems.forEach((line, idx) => {
    const wrapped = doc.splitTextToSize(line, contentWidth - 8);
    doc.text(wrapped[0], marginX + 4, cursorY + 5.8 + idx * 5.2);
  });
  cursorY += metaBoxHeight + 8;

  // Tags
  if (Array.isArray(material.tags) && material.tags.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(37, 99, 235);
    doc.text(`Kata Kunci: ${material.tags.join('   ')}`, marginX, cursorY);
    cursorY += 8;
  }

  const ensureSpace = (neededHeight) => {
    if (cursorY + neededHeight > bottomLimit) {
      doc.addPage();
      drawPageChrome({
        doc,
        pageWidth,
        pageHeight,
        marginX,
        headerLogo,
        watermarkLogo,
        material,
      });
      cursorY = 32;
    }
  };

  // Abstract
  const abstractText = material.abstract || material.description || '';
  if (abstractText) {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Abstrak / Ringkasan', marginX, cursorY);
    cursorY += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    const abstractLines = doc.splitTextToSize(abstractText, contentWidth);
    abstractLines.forEach((line) => {
      ensureSpace(6);
      doc.text(line, marginX, cursorY);
      cursorY += 5.2;
    });
    cursorY += 6;
  }

  // Preview Sections
  const sections = Array.isArray(material.previewSections) ? material.previewSections : [];
  sections.forEach((section) => {
    ensureSpace(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.2);
    doc.setTextColor(30, 64, 175);
    const headingLines = doc.splitTextToSize(section.heading, contentWidth);
    headingLines.forEach((hLine) => {
      ensureSpace(7);
      doc.text(hLine, marginX, cursorY);
      cursorY += 5.6;
    });

    cursorY += 0.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    const bodyLines = doc.splitTextToSize(section.body, contentWidth);
    bodyLines.forEach((bLine) => {
      ensureSpace(6);
      doc.text(bLine, marginX, cursorY);
      cursorY += 5.2;
    });
    cursorY += 6.5;
  });

  // Reference citation block
  ensureSpace(22);
  doc.setDrawColor(226, 232, 240);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  cursorY += 6;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  doc.setTextColor(100, 116, 139);
  const shareUrl = `${window.location.origin}/katalog?materi=${encodeURIComponent(material.id)}`;
  const citationLines = doc.splitTextToSize(
    `Sumber Resmi: ${material.author} (${material.year}). "${material.title}". Diunduh melalui InfoLearn (${shareUrl}).`,
    contentWidth
  );
  citationLines.forEach((cLine) => {
    ensureSpace(5);
    doc.text(cLine, marginX, cursorY);
    cursorY += 4.6;
  });

  // Add page numbering footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Dokumen ber-watermark resmi InfoLearn',
      marginX,
      pageHeight - 9.5
    );
    doc.text(
      `Halaman ${i} dari ${totalPages}`,
      pageWidth - marginX,
      pageHeight - 9.5,
      { align: 'right' }
    );
  }

  const fileName = slugifyFileName(material.title);
  doc.save(fileName);
  return fileName;
}

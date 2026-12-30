import JSZip from 'jszip';
import { jsPDF } from 'jspdf';
import { ExportDocument, serializeDocumentToMarkdown } from './wikiLogic';

export type ExportFormat = 'pdf' | 'epub' | 'md' | 'odt' | 'docx' | 'jpg' | 'zip';

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function buildMarkdownBlob(doc: ExportDocument): Blob {
  const markdown = serializeDocumentToMarkdown(doc);
  return new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
}

export function buildPdfBlob(doc: ExportDocument): Blob {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const marginX = 48;
  const maxWidth = pageWidth - marginX * 2;
  let y = 56;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      pdf.addPage();
      y = 52;
    }
  };

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(71, 85, 105);
  pdf.text(`DeguOS Wiki · ${doc.sectionLabel} · Updated ${doc.updatedAt}`, marginX, y);
  y += 22;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  pdf.setTextColor(15, 23, 42);
  const titleLines = pdf.splitTextToSize(doc.title, maxWidth);
  pdf.text(titleLines, marginX, y);
  y += titleLines.length * 24 + 4;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.5);
  pdf.setTextColor(71, 85, 105);
  const subLines = pdf.splitTextToSize(doc.subtitle, maxWidth);
  pdf.text(subLines, marginX, y);
  y += subLines.length * 14 + 10;

  pdf.setDrawColor(203, 213, 225);
  pdf.line(marginX, y, pageWidth - marginX, y);
  y += 18;

  for (const block of doc.blocks) {
    if (block.type === 'heading') {
      ensureSpace(block.level === 2 ? 32 : 24);
      y += block.level === 2 ? 8 : 4;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(block.level === 2 ? 14 : 11.5);
      pdf.setTextColor(15, 23, 42);
      const lines = pdf.splitTextToSize(block.text, maxWidth);
      pdf.text(lines, marginX, y);
      y += lines.length * (block.level === 2 ? 18 : 15) + 4;
    } else if (block.type === 'paragraph') {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.setTextColor(30, 41, 59);
      const lines = pdf.splitTextToSize(block.text, maxWidth);
      ensureSpace(lines.length * 14 + 8);
      pdf.text(lines, marginX, y);
      y += lines.length * 14 + 6;
    } else if (block.type === 'callout') {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9.5);
      const combined = `${block.label}: ${block.text}`;
      const lines = pdf.splitTextToSize(combined, maxWidth - 24);
      const boxH = lines.length * 13 + 16;
      ensureSpace(boxH + 8);
      pdf.setFillColor(239, 246, 255);
      pdf.setDrawColor(147, 197, 253);
      pdf.roundedRect(marginX, y - 4, maxWidth, boxH, 4, 4, 'FD');
      pdf.setTextColor(30, 58, 138);
      pdf.text(lines, marginX + 12, y + 10);
      y += boxH + 10;
    } else if (block.type === 'list') {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.setTextColor(30, 41, 59);
      for (const entry of block.items) {
        const lines = pdf.splitTextToSize(`• ${entry}`, maxWidth - 14);
        ensureSpace(lines.length * 13.5 + 4);
        pdf.text(lines, marginX + 8, y);
        y += lines.length * 13.5 + 3;
      }
      y += 5;
    } else if (block.type === 'code') {
      pdf.setFont('courier', 'normal');
      pdf.setFontSize(9);
      const lines = pdf.splitTextToSize(block.code, maxWidth - 20);
      const boxH = lines.length * 13 + 14;
      ensureSpace(boxH + 6);
      pdf.setFillColor(241, 245, 249);
      pdf.roundedRect(marginX, y - 4, maxWidth, boxH, 4, 4, 'F');
      pdf.setTextColor(15, 23, 42);
      pdf.text(lines, marginX + 10, y + 9);
      y += boxH + 8;
    } else if (block.type === 'table') {
      const colW = maxWidth / Math.max(1, block.headers.length);
      ensureSpace(26);
      pdf.setFillColor(241, 245, 249);
      pdf.rect(marginX, y - 10, maxWidth, 20, 'F');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.setTextColor(15, 23, 42);
      block.headers.forEach((header, idx) => {
        pdf.text(pdf.splitTextToSize(header, colW - 8)[0] ?? '', marginX + idx * colW + 4, y + 3);
      });
      y += 16;

      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(51, 65, 85);
      for (const row of block.rows) {
        const cellLines = row.map((cell) => pdf.splitTextToSize(cell, colW - 8));
        const maxLines = Math.max(1, ...cellLines.map((c) => c.length));
        const rowH = maxLines * 11 + 8;
        ensureSpace(rowH);
        cellLines.forEach((lines, idx) => {
          pdf.text(lines, marginX + idx * colW + 4, y + 2);
        });
        pdf.setDrawColor(226, 232, 240);
        pdf.line(marginX, y + rowH - 6, pageWidth - marginX, y + rowH - 6);
        y += rowH;
      }
      y += 8;
    }
  }

  return pdf.output('blob');
}

export async function buildEpubBlob(doc: ExportDocument): Promise<Blob> {
  const zip = new JSZip();
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });

  zip.file(
    'META-INF/container.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`
  );

  const bodyParts: string[] = [
    `<p style="color:#475569;font-size:0.85em;">${escapeXml(doc.sectionLabel)} · ${escapeXml(doc.updatedAt)}</p>`,
    `<h1>${escapeXml(doc.title)}</h1>`,
    `<p><em>${escapeXml(doc.subtitle)}</em></p>`,
    `<hr/>`,
  ];

  for (const block of doc.blocks) {
    if (block.type === 'heading') {
      const tag = block.level === 2 ? 'h2' : 'h3';
      bodyParts.push(`<${tag}>${escapeXml(block.text)}</${tag}>`);
    } else if (block.type === 'paragraph') {
      bodyParts.push(`<p>${escapeXml(block.text)}</p>`);
    } else if (block.type === 'callout') {
      bodyParts.push(
        `<blockquote style="border:1px solid #cbd5e1;padding:10px;background:#f8fafc;"><strong>${escapeXml(block.label)}:</strong> ${escapeXml(block.text)}</blockquote>`
      );
    } else if (block.type === 'list') {
      bodyParts.push(`<ul>${block.items.map((item) => `<li>${escapeXml(item)}</li>`).join('')}</ul>`);
    } else if (block.type === 'code') {
      bodyParts.push(`<pre style="background:#f1f5f9;padding:8px;"><code>${escapeXml(block.code)}</code></pre>`);
    } else if (block.type === 'table') {
      const thead = `<tr>${block.headers.map((h) => `<th style="border:1px solid #cbd5e1;padding:6px;text-align:left;">${escapeXml(h)}</th>`).join('')}</tr>`;
      const tbody = block.rows
        .map(
          (r) =>
            `<tr>${r.map((cell) => `<td style="border:1px solid #cbd5e1;padding:6px;">${escapeXml(cell)}</td>`).join('')}</tr>`
        )
        .join('');
      bodyParts.push(`<table style="border-collapse:collapse;width:100%;"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`);
    }
  }

  zip.file(
    'OEBPS/chapter1.xhtml',
    `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta charset="utf-8"/>
  <title>${escapeXml(doc.title)}</title>
  <style>body{font-family:sans-serif;line-height:1.55;color:#0f172a;max-width:44em;margin:1.5em auto;padding:0 1em;}h1,h2,h3{color:#0f172a;}</style>
</head>
<body>
${bodyParts.join('\n')}
</body>
</html>`
  );

  zip.file(
    'OEBPS/nav.xhtml',
    `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en">
<head><meta charset="utf-8"/><title>Contents</title></head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Contents</h1>
    <ol><li><a href="chapter1.xhtml">${escapeXml(doc.title)}</a></li></ol>
  </nav>
</body>
</html>`
  );

  zip.file(
    'OEBPS/content.opf',
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="uid">urn:deguos:wiki:${escapeXml(doc.filenameBase)}</dc:identifier>
    <dc:title>${escapeXml(doc.title)}</dc:title>
    <dc:language>en</dc:language>
    <dc:creator>DeguOS Wiki</dc:creator>
    <meta property="dcterms:modified">2026-12-29T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="chapter1" href="chapter1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine>
    <itemref idref="chapter1"/>
  </spine>
</package>`
  );

  return zip.generateAsync({ type: 'blob', mimeType: 'application/epub+zip' });
}

export async function buildOdtBlob(doc: ExportDocument): Promise<Blob> {
  const zip = new JSZip();
  zip.file('mimetype', 'application/vnd.oasis.opendocument.text', { compression: 'STORE' });

  zip.file(
    'META-INF/manifest.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
  <manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text"/>
  <manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
  <manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
</manifest:manifest>`
  );

  zip.file(
    'styles.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" office:version="1.2">
  <office:styles/>
</office:document-styles>`
  );

  const paragraphs: string[] = [
    `<text:h text:outline-level="1">${escapeXml(doc.title)}</text:h>`,
    `<text:p>${escapeXml(doc.subtitle)}</text:p>`,
    `<text:p>Section: ${escapeXml(doc.sectionLabel)} · Updated: ${escapeXml(doc.updatedAt)}</text:p>`,
  ];

  for (const block of doc.blocks) {
    if (block.type === 'heading') {
      paragraphs.push(`<text:h text:outline-level="${block.level}">${escapeXml(block.text)}</text:h>`);
    } else if (block.type === 'paragraph') {
      paragraphs.push(`<text:p>${escapeXml(block.text)}</text:p>`);
    } else if (block.type === 'callout') {
      paragraphs.push(`<text:p>${escapeXml(`${block.label}: ${block.text}`)}</text:p>`);
    } else if (block.type === 'list') {
      paragraphs.push(
        `<text:list>${block.items.map((item) => `<text:list-item><text:p>${escapeXml(item)}</text:p></text:list-item>`).join('')}</text:list>`
      );
    } else if (block.type === 'code') {
      paragraphs.push(`<text:p>${escapeXml(block.code)}</text:p>`);
    } else if (block.type === 'table') {
      paragraphs.push(`<text:p>${escapeXml(block.headers.join(' | '))}</text:p>`);
      for (const row of block.rows) {
        paragraphs.push(`<text:p>${escapeXml(row.join(' | '))}</text:p>`);
      }
    }
  }

  zip.file(
    'content.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.2">
  <office:body>
    <office:text>
      ${paragraphs.join('\n      ')}
    </office:text>
  </office:body>
</office:document-content>`
  );

  return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.oasis.opendocument.text' });
}

export async function buildDocxBlob(doc: ExportDocument): Promise<Blob> {
  const zip = new JSZip();

  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file(
    'word/_rels/document.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  zip.file(
    'word/styles.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:b/><w:sz w:val="36"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:rPr><w:b/><w:sz w:val="24"/></w:rPr></w:style>
</w:styles>`
  );

  const wP = (text: string, style?: string, boldPrefix?: string) => {
    const pPr = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : '';
    const prefixRun = boldPrefix
      ? `<w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${escapeXml(boldPrefix)}</w:t></w:r>`
      : '';
    return `<w:p>${pPr}${prefixRun}<w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
  };

  const bodyNodes: string[] = [
    wP(doc.title, 'Heading1'),
    wP(doc.subtitle),
    wP(`Section: ${doc.sectionLabel} · Updated: ${doc.updatedAt}`),
  ];

  for (const block of doc.blocks) {
    if (block.type === 'heading') {
      bodyNodes.push(wP(block.text, block.level === 2 ? 'Heading2' : 'Heading3'));
    } else if (block.type === 'paragraph') {
      bodyNodes.push(wP(block.text));
    } else if (block.type === 'callout') {
      bodyNodes.push(wP(block.text, undefined, `${block.label}: `));
    } else if (block.type === 'list') {
      for (const entry of block.items) {
        bodyNodes.push(wP(`• ${entry}`));
      }
    } else if (block.type === 'code') {
      bodyNodes.push(wP(block.code));
    } else if (block.type === 'table') {
      bodyNodes.push(wP(block.headers.join(' | '), undefined, 'Table: '));
      for (const row of block.rows) {
        bodyNodes.push(wP(row.join(' | ')));
      }
    }
  }

  zip.file(
    'word/document.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyNodes.join('\n    ')}
    <w:sectPr/>
  </w:body>
</w:document>`
  );

  return zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function buildJpgBlob(doc: ExportDocument): Promise<Blob> {
  const width = 1200;
  const padX = 72;
  const contentWidth = width - padX * 2;
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d')!;

  type DrawOp =
    | { kind: 'text'; text: string; font: string; color: string; x: number; y: number; lh: number }
    | { kind: 'line'; y: number }
    | { kind: 'box'; y: number; h: number; bg: string; border: string };

  const ops: DrawOp[] = [];
  let y = 64;

  const pushText = (text: string, font: string, color: string, lh: number, extraX = 0, widthOverride?: number) => {
    mCtx.font = font;
    const lines = wrapCanvasText(mCtx, text, widthOverride ?? contentWidth - extraX);
    for (const line of lines) {
      ops.push({ kind: 'text', text: line, font, color, x: padX + extraX, y, lh });
      y += lh;
    }
  };

  pushText(`DEGUOS WIKI  ·  ${doc.sectionLabel.toUpperCase()}  ·  ${doc.updatedAt}`, '600 14px "Plus Jakarta Sans", sans-serif', '#60A5FA', 24);
  y += 8;
  pushText(doc.title, '700 34px "Plus Jakarta Sans", sans-serif', '#F8FAFC', 44);
  y += 6;
  pushText(doc.subtitle, '400 18px "DM Sans", sans-serif', '#94A3B8', 28);
  y += 14;
  ops.push({ kind: 'line', y });
  y += 28;

  for (const block of doc.blocks) {
    if (y > 4200) {
      pushText('... (Full document available in PDF, EPUB, MD, ODT, and DOCX)', 'italic 16px "DM Sans", sans-serif', '#94A3B8', 26);
      break;
    }
    if (block.type === 'heading') {
      y += block.level === 2 ? 12 : 6;
      pushText(
        block.text,
        block.level === 2 ? '700 24px "Plus Jakarta Sans", sans-serif' : '600 19px "Plus Jakarta Sans", sans-serif',
        '#F1F5F9',
        block.level === 2 ? 34 : 28
      );
      y += 4;
    } else if (block.type === 'paragraph') {
      pushText(block.text, '400 16px "DM Sans", sans-serif', '#CBD5E1', 25);
      y += 10;
    } else if (block.type === 'callout') {
      mCtx.font = '400 15px "DM Sans", sans-serif';
      const lines = wrapCanvasText(mCtx, `${block.label}: ${block.text}`, contentWidth - 40);
      const boxH = lines.length * 23 + 24;
      ops.push({ kind: 'box', y: y - 16, h: boxH, bg: 'rgba(59,130,246,0.12)', border: 'rgba(96,165,250,0.35)' });
      pushText(`${block.label}: ${block.text}`, '400 15px "DM Sans", sans-serif', '#DBEAFE', 23, 20, contentWidth - 40);
      y += 18;
    } else if (block.type === 'list') {
      for (const item of block.items) {
        pushText(`• ${item}`, '400 15px "DM Sans", sans-serif', '#CBD5E1', 23, 14);
      }
      y += 10;
    } else if (block.type === 'code') {
      const boxH = 44;
      ops.push({ kind: 'box', y: y - 14, h: boxH, bg: '#07090E', border: 'rgba(255,255,255,0.12)' });
      pushText(block.code, '500 14px "JetBrains Mono", monospace', '#93C5FD', 22, 16);
      y += 22;
    } else if (block.type === 'table') {
      pushText(block.headers.join('  |  '), '600 14px "DM Sans", sans-serif', '#93C5FD', 24);
      for (const row of block.rows) {
        pushText(row.join('  |  '), '400 14px "DM Sans", sans-serif', '#CBD5E1', 22);
      }
      y += 12;
    }
  }

  y += 40;
  const height = Math.max(820, Math.min(4600, y));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090B10';
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.5, 0, 40, width * 0.5, 0, 680);
  glow.addColorStop(0, 'rgba(37, 99, 235, 0.16)');
  glow.addColorStop(1, 'rgba(9, 11, 16, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, 700);

  for (const op of ops) {
    if (op.kind === 'line') {
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padX, op.y);
      ctx.lineTo(width - padX, op.y);
      ctx.stroke();
    } else if (op.kind === 'box') {
      ctx.fillStyle = op.bg;
      ctx.strokeStyle = op.border;
      ctx.lineWidth = 1;
      ctx.fillRect(padX, op.y, contentWidth, op.h);
      ctx.strokeRect(padX, op.y, contentWidth, op.h);
    } else {
      ctx.font = op.font;
      ctx.fillStyle = op.color;
      ctx.fillText(op.text, op.x, op.y);
    }
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to render JPEG export'));
      },
      'image/jpeg',
      0.92
    );
  });
}

export async function buildAllFormatsZipBlob(doc: ExportDocument): Promise<Blob> {
  const zip = new JSZip();
  const base = doc.filenameBase;

  const [pdfBlob, epubBlob, odtBlob, docxBlob, jpgBlob] = await Promise.all([
    Promise.resolve(buildPdfBlob(doc)),
    buildEpubBlob(doc),
    buildOdtBlob(doc),
    buildDocxBlob(doc),
    buildJpgBlob(doc),
  ]);
  const mdBlob = buildMarkdownBlob(doc);

  zip.file(`${base}.pdf`, pdfBlob);
  zip.file(`${base}.epub`, epubBlob);
  zip.file(`${base}.md`, mdBlob);
  zip.file(`${base}.odt`, odtBlob);
  zip.file(`${base}.docx`, docxBlob);
  zip.file(`${base}.jpg`, jpgBlob);

  return zip.generateAsync({ type: 'blob', mimeType: 'application/zip' });
}

export async function exportWikiDocument(doc: ExportDocument, format: ExportFormat): Promise<string> {
  const base = doc.filenameBase;
  let blob: Blob;
  let filename: string;

  switch (format) {
    case 'pdf':
      blob = buildPdfBlob(doc);
      filename = `${base}.pdf`;
      break;
    case 'epub':
      blob = await buildEpubBlob(doc);
      filename = `${base}.epub`;
      break;
    case 'md':
      blob = buildMarkdownBlob(doc);
      filename = `${base}.md`;
      break;
    case 'odt':
      blob = await buildOdtBlob(doc);
      filename = `${base}.odt`;
      break;
    case 'docx':
      blob = await buildDocxBlob(doc);
      filename = `${base}.docx`;
      break;
    case 'jpg':
      blob = await buildJpgBlob(doc);
      filename = `${base}.jpg`;
      break;
    case 'zip':
      blob = await buildAllFormatsZipBlob(doc);
      filename = `${base}-all-formats.zip`;
      break;
  }

  triggerDownload(blob, filename);
  return filename;
}

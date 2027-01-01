// One-page ASCII PDF. Byte offsets are calculated after escaping all variable text.
export function worksheet(title) {
  const lines = [
    'Study Store   /   Demo worksheet',
    title.replace(/[^a-zA-Z0-9 -]/g, ' ').slice(0, 56),
    '1. Choose a concept and define it in your own words.',
    '2. Draw a labelled diagram or work through an example.',
    '3. Which assumption would change your result?',
    '4. Check your explanation against your textbook.',
    'Independent practice only. Do not submit this sheet.',
  ];
  const stream =
    'BT /F1 15 Tf 48 770 Td ' +
    lines.map((line) => '(' + line + ') Tj 0 -96 Td').join(' ') +
    ' ET\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream',
  ];
  let pdf = '%PDF-1.4\n',
    xref = 'xref\n0 6\n0000000000 65535 f \n';
  objects.forEach((obj, i) => {
    xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
    pdf += i + 1 + ' 0 obj\n' + obj + '\nendobj\n';
  });
  return Buffer.from(
    pdf +
      xref +
      'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n' +
      pdf.length +
      '\n%%EOF\n',
  );
}

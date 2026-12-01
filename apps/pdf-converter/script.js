const contentEl = document.getElementById('content');
const convertBtn = document.getElementById('convertBtn');
const downloadLink = document.getElementById('downloadLink');

function htmlToPdf(html) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('p', 'pt', 'a4');
  const docSplit = doc.splitTextToSize(html, doc.internal.pageSize.getWidth());
  let y = 0;
  for (let i = 0; i < docSplit.length; i++) {
    doc.text(docSplit[i], 10, y + 10);
    y += 20;
    if (y > doc.internal.pageSize.getHeight()) {
      doc.addPage();
      y = 10;
    }
  }
  return doc;
}

convertBtn.addEventListener('click', () => {
  const html = contentEl.value.trim();
  if (!html) {
    alert('Please enter HTML content to convert.');
    return;
  }
  const doc = htmlToPdf(html);
  const pdfBlob = doc.output('bloburl');
  const url = URL.createObjectURL(pdfBlob);
  downloadLink.innerHTML = `<a href="${url}" download="converted.pdf">Download PDF</a>`;
});
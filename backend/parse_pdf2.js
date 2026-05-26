const fs = require('fs');
const PDFParser = require("pdf2json");

const pdfParser = new PDFParser(this, 1);

pdfParser.on("pdfParser_dataError", errData => console.error(errData.parserError) );
pdfParser.on("pdfParser_dataReady", pdfData => {
    fs.writeFileSync('d:/projects/portfolio-with-tanz/resume_text.txt', pdfParser.getRawTextContent());
    console.log("PDF parsed successfully.");
});

pdfParser.loadPDF('d:/projects/portfolio-with-tanz/pdfs/Avi Patel Resume.pdf');

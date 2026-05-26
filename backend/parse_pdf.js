const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('d:/projects/portfolio-with-tanz/pdfs/Avi Patel Resume.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('d:/projects/portfolio-with-tanz/resume_text.txt', data.text);
    console.log("PDF parsed successfully.");
}).catch(err => {
    console.error("Error parsing PDF:", err);
});

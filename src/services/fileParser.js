import * as pdfjsLib from 'pdfjs-dist';

// Set worker path for PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const extractTextFromFile = async (file) => {
  if (!file) {
    throw new Error('No file provided');
  }

  const fileType = file.type;
  
  // Handle PDF files
  if (fileType === 'application/pdf') {
    return extractTextFromPDF(file);
  }
  
  // Handle DOC and DOCX files
  if (fileType === 'application/msword' || 
      fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return extractTextFromWord(file);
  }

  throw new Error('Unsupported file type. Please upload a PDF, DOC, or DOCX file.');
};

const extractTextFromPDF = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\\n';
    }
    
    return fullText.trim();
  } catch (error) {
    throw new Error('Failed to extract text from PDF: ' + error.message);
  }
};

const extractTextFromWord = async (file) => {
  // For now, we'll just read it as text and inform the user about the limitation
  try {
    const text = await file.text();
    return text + '\\n\\nNote: DOC/DOCX parsing is limited. For best results, please upload a PDF file.';
  } catch (error) {
    throw new Error('Failed to extract text from Word document: ' + error.message);
  }
};
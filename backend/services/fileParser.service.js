import mammoth from 'mammoth'; // For .docx files
import XLSX from 'xlsx';       // For .xlsx files
import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';

// This line manually sets a required property that the library sometimes fails to set itself.
pdfjsLib.GlobalWorkerOptions.workerSrc = `pdfjs-dist/build/pdf.worker.mjs`;
/**
 * @description Extracts all text content from a PDF file buffer.
 * @param {Buffer} buffer The raw file data from the uploaded file.
 * @returns {Promise<string>} A promise that resolves to the combined text of all pages.
 */
const parsePdf = async (buffer) => {
    const data = new Uint8Array(buffer);
    const pdf = await pdfjsLib.getDocument({ 
        data,
        // The legacy build doesn't use a worker, but setting this is still good practice
        worker: false 
    }).promise;
    let content = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        content += textContent.items.map(item => item.str).join(' ');
    }
    return content;
};
/**
 * @description Extracts all text content from a .docx file buffer.
 * @param {Buffer} buffer The raw file data.
 * @returns {Promise<string>} The extracted text content.
 */
const parseDocx = async (buffer) => {
    const { value } = await mammoth.extractRawText({ buffer });
    return value;
};

/**
 * @description Extracts content from all sheets of an .xlsx file and converts it to a single CSV string.
 * @param {Buffer} buffer The raw file data.
 * @returns {Promise<string>} The extracted text content as a CSV string.
 */
const parseXlsx = async (buffer) => {
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    let content = '';
    
    workbook.SheetNames.forEach(sheetName => {
        const worksheet = workbook.Sheets[sheetName];
        content += XLSX.utils.sheet_to_csv(worksheet);
    });
    
    return content;
};


/**
 * @description The main service function. It checks the file's MIME type to determine which
 * parser to use, then calls the appropriate function to extract the text.
 * @param {object} file The file object from multer, which contains the buffer and mimetype.
 * @returns {Promise<string>} The extracted text content from the file.
 * @throws {Error} Throws an error if the file type is not supported.
 */
const parseFile = async (file) => {
    // Destructure the buffer (the actual file data) and the mimetype (the file type) from the file object.
    const { buffer, mimetype } = file;

    // A switch statement to route the file to the correct parser based on its type.
    switch (mimetype) {
        case 'application/pdf':
            return parsePdf(buffer);
        case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
            return parseDocx(buffer);
        case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
        case 'application/vnd.ms-excel':
            return parseXlsx(buffer);
        default:
            console.error(`Unsupported file type: ${mimetype}`);
            throw new Error('Unsupported file type. Please upload a PDF, DOCX, or XLSX file.');
    }
};

export default {
    parseFile
};
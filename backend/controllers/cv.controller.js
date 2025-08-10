import fileParserService from '../services/fileParser.service.js';
import aiFormatterService from '../services/aiFormatter.service.js';
import Cv from '../models/Cv.model.js';

export const formatCv = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        console.log(`[Controller] Parsing file: ${req.file.originalname}`);
        const rawText = await fileParserService.parseFile(req.file);
        if (!rawText || !rawText.trim()) {
            return res.status(400).json({ message: 'Could not extract text from file.' });
        }
        
        console.log(`[Controller] Sending extracted text to AI service...`);
        const formattedData = await aiFormatterService.formatCvWithAI(rawText);
        
        console.log(`[Controller] Saving formatted CV to database...`);
        const newCv = new Cv({
            ...formattedData,
            originalFileName: req.file.originalname
        });
        await newCv.save();
        
        newCv.candidateId = `BH${newCv._id.toString().slice(-6).toUpperCase()}`;
        await newCv.save();
        
        console.log(`[Controller] CV saved with ID: ${newCv._id} and Candidate ID: ${newCv.candidateId}`);


        return res.status(200).json({
            formattedCv: newCv,
            rawText: rawText 
        });

    } catch (error) {
        console.error('[Controller] Error during CV formatting process:', error);
        const message = error.message.includes("Unsupported file type") 
            ? error.message 
            : 'An internal server error occurred while processing the CV.';
        
        return res.status(500).json({ message, error: error.message });
    }
};
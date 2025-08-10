import Registration from '../models/Registration.model.js';
import Cv from '../models/Cv.model.js';

/**
 * @description Saves or updates a registration form. It finds a form using the provided CV ID.
 * If a form exists, it updates it with the new data. If not, it creates a new one.
 * This is known as an "upsert" operation.
 * * @param {object} req The request object from Express, containing the form data in `req.body`.
 * @param {object} res The response object from Express, used to send back a status and data.
 */
export const saveRegistration = async (req, res) => {
    try {
        
        const { cvId, ...formData } = req.body;

        
        if (!cvId) {
            return res.status(400).json({ message: 'cvId is required to save a registration form.' });
        }

        
        const cvExists = await Cv.findById(cvId);
        if (!cvExists) {
            return res.status(404).json({ message: 'Associated CV not found.' });
        }

        // Find a registration document with the matching cvId and update it.
        // The `upsert: true` option tells MongoDB to create a new document if one isn't found.
        // The `new: true` option ensures the updated (or new) document is returned.
        const updatedRegistration = await Registration.findOneAndUpdate(
            { cvId: cvId }, 
            { cvId, ...formData }, 
            { new: true, upsert: true, runValidators: true } 
        );

        res.status(200).json({ message: 'Registration form saved successfully.', data: updatedRegistration });

    } catch (error) {
        console.error('[Controller] Error saving registration form:', error);
        res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
    }
};


/**
 * @description Fetches a single registration form from the database using the ID of the CV it's linked to.
 * * @param {object} req The request object, containing the cvId in the URL parameters (e.g., /api/registration/some-id).
 * @param {object} res The response object, used to send back the found data or null.
 */
export const getRegistration = async (req, res) => {
    try {
        // Get the CV ID from the URL parameters (e.g., req.params.cvId).
        const { cvId } = req.params;

        // Make sure a cvId was actually provided in the URL.
        if (!cvId) {
            return res.status(400).json({ message: 'cvId parameter is required.' });
        }

        // Search the Registration collection for a document with the matching cvId.
        const registration = await Registration.findOne({ cvId: cvId });

        // If no form is found, it's not an error. It just means the user hasn't created one yet.
        // Send back `null` so the frontend knows to display a blank, pre-filled form.
        if (!registration) {
            return res.status(200).json(null);
        }

        // If a form is found, send it back to the frontend.
        res.status(200).json(registration);

    } catch (error) {
        // If the database query fails, log the error and send a generic server error message.
        console.error('[Controller] Error fetching registration form:', error);
        res.status(500).json({ message: 'An internal server error occurred.', error: error.message });
    }
};
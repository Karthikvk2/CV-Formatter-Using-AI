import { useState, useCallback } from 'react';
import { formatCvApi } from '../api/cvService'; 
import { processImage } from '../utils/imageProcessor';
import { produce } from 'immer';

export const useCvFormatter = () => {
    const [formattedCv, setFormattedCv] = useState(null);
    const [rawText, setRawText] = useState('');
    
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [candidatePhoto, setCandidatePhoto] = useState(null);

    const handleCvDrop = useCallback(async (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;

        setIsLoading(true);
        setError('');
        setFormattedCv(null);
        setRawText(''); 
        setCandidatePhoto(null);

        try {
            const { formattedCv, rawText } = await formatCvApi(file);
            setFormattedCv(formattedCv);
            setRawText(rawText);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handlePhotoDrop = useCallback(async (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;
        try {
            const processedImage = await processImage(file);
            setCandidatePhoto(processedImage);
        } catch (err) {
            console.error('Error processing image:', err);
            setError('There was an error processing the photo. Please try another image.');
        }
    }, []);

    const handleContentUpdate = useCallback((path, value) => {
        setFormattedCv(
            produce(draft => {
                let current = draft;
                for (let i = 0; i < path.length - 1; i++) {
                    current = current[path[i]];
                }
                current[path[path.length - 1]] = value;
            })
        );
    }, []);

    const startOver = useCallback(() => {
        setFormattedCv(null);
        setRawText('');
        setCandidatePhoto(null);
        setError('');
        setIsLoading(false);
    }, []);

    return {
        formattedCv,
        rawText,
        isLoading,
        error,
        candidatePhoto,
        handleCvDrop,
        handlePhotoDrop,
        handleContentUpdate,
        startOver,
    };
};
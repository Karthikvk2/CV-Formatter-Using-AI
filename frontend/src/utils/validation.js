const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the entire registration form data.
 * @param {object} data - The current form data.
 * @returns {object} An object containing any validation errors.
 */
export const validateRegistrationForm = (data) => {
    const errors = {};

    const requiredFields = [
        'title', 'firstName', 'lastName', 'jobTitle', 'dateOfBirth', 'gender',
        'pronouns', 'maritalStatus', 'email', 'mobile', 'address', 'nationality',
        'languages', 'niNumber', 'rightToWorkUK', 'desiredSalary', 'noticePeriod',
        'workLocation', 'liveInOut'
    ];

    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            errors[field] = 'This field is required.';
        }
    });
    
    if (data.email && !emailRegex.test(data.email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (!data.emergencyContact?.name?.trim()) {
        errors['emergencyContact.name'] = 'This field is required.';
    }
    if (!data.emergencyContact?.telephone?.trim()) {
        errors['emergencyContact.telephone'] = 'This field is required.';
    }
    if (!data.emergencyContact?.relationship?.trim()) {
        errors['emergencyContact.relationship'] = 'This field is required.';
    }

    return errors;
};
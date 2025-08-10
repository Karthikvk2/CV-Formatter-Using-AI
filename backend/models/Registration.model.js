import mongoose from 'mongoose';

const EmergencyContactSchema = new mongoose.Schema({
    name: { type: String, trim: true },
    telephone: { type: String, trim: true },
    relationship: { type: String, trim: true }
});

const RegistrationSchema = new mongoose.Schema({
    cvId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Cv', 
        required: true,
        unique: true 
    },
    title: { type: String, default: '' },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    jobTitle: { type: String, default: '', trim: true },
    dateOfBirth: { type: String, default: '' },
    gender: { type: String, default: '' },
    pronouns: { type: String, default: '' },
    maritalStatus: { type: String, default: '' },
    email: { type: String, required: true, trim: true },
    mobile: { type: String, default: '', trim: true },
    address: { type: String, default: '' },
    nationality: { type: String, default: '' },
    languages: { type: String, default: '' },
    niNumber: { type: String, default: '' },
    rightToWorkUK: { type: String, default: '' },
    desiredSalary: { type: String, default: '' },
    noticePeriod: { type: String, default: '' },
    workLocation: { type: String, default: '' },
    liveInOut: { type: String, default: '' },
    willingToTravel: { type: String, default: 'Yes' },
    hasDbs: { type: String, default: 'No' },
    cleanLicence: { type: String, default: 'Yes' },
    smokes: { type: String, default: 'No' },
    hasDependants: { type: String, default: 'No' },
    criminalRecord: { type: String, default: 'No' },
    happyWithPets: { type: String, default: 'Yes' },
    hasPets: { type: String, default: 'No' },
    emergencyContact: EmergencyContactSchema
}, { timestamps: true });

const Registration = mongoose.model('Registration', RegistrationSchema);

export default Registration;
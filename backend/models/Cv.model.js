import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema({
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    company: { type: String, default: '' },
    location: { type: String, default: '' },
    title: { type: String, default: '' },
    duties: [{ type: String }]
});

const EducationSchema = new mongoose.Schema({
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    institution: { type: String, default: '' },
    course: { type: String, default: '' }
});

const CvSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    jobTitle: { type: String, default: '', trim: true },
    personalDetails: {
        nationality: { type: String, default: '' },
        languages: { type: String, default: '' },
        dateOfBirth: { type: String, default: '' },
        maritalStatus: { type: String, default: '' },
        email: { type: String, default: '' },
        mobile: { type: String, default: '' }
    },
    profile: { type: String, default: '' },
    experience: [ExperienceSchema],
    education: [EducationSchema],
    keySkills: [{ type: String }],
    interests: [{ type: String }],
    originalFileName: { type: String, required: true },
    candidateId: { 
        type: String, 
        unique: true,
        sparse: true 
    },
}, { timestamps: true });

const Cv = mongoose.model('Cv', CvSchema);

export default Cv;
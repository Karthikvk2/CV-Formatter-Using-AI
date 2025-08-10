import { useDropzone } from 'react-dropzone';
import { EditableField } from './ui/EditableField';

const SectionTitle = ({ children }) => (
    <h4 className="font-bold text-gray-800 border-b border-gray-200 pb-1 mb-3 mt-6 text-base">{children}</h4>
);

const CVPreview = ({ cvData, photo, onPhotoDrop, onContentUpdate }) => {
    const { getRootProps: getPhotoRootProps, getInputProps: getPhotoInputProps } = useDropzone({
        onDrop: onPhotoDrop,
        accept: { 'image/*': ['.jpeg', '.png', '.jpg'] },
        maxFiles: 1,
    });

    if (!cvData) {
        return <div className="h-[70vh] border rounded-md p-4 bg-gray-50 flex items-center justify-center"><p className="text-gray-500">CV Preview will appear here.</p></div>;
    }

    const experienceData = (cvData.experience || []).map(exp => (typeof exp === 'string' ? JSON.parse(exp) : exp)).filter(Boolean);
    const educationData = (cvData.education || []).map(edu => (typeof edu === 'string' ? JSON.parse(edu) : edu)).filter(Boolean);
    const combinedSkillsAndInterests = [
        ...(cvData.keySkills || []),
        ...(cvData.interests || []),
    ];

    return (
        <div id="cv-preview-visible" className="h-[70vh] overflow-y-auto border rounded-md p-6 bg-white text-sm">
            <div className="text-center mb-6">
                <div {...getPhotoRootProps()} className="w-36 h-36 rounded-md mx-auto mb-4 bg-gray-100 flex items-center justify-center cursor-pointer border-2 border-dashed hover:border-indigo-400">
                    {photo ? (
                        <img src={photo} alt="Candidate" className="w-full h-full object-cover rounded-md" />
                    ) : (
                        <div className="text-xs text-center text-gray-500 p-2">Click or drop photo here</div>
                    )}
                    <input {...getPhotoInputProps()} className="sr-only" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                    <EditableField value={cvData.name || 'N/A'} path={['name']} onUpdate={onContentUpdate} />
                </h3>
                <p className="text-lg text-gray-600">
                    <EditableField value={cvData.jobTitle || 'N/A'} path={['jobTitle']} onUpdate={onContentUpdate} />
                </p>
            </div>

            <SectionTitle>Profile</SectionTitle>
            <EditableField value={cvData.profile || 'N/A'} path={['profile']} onUpdate={onContentUpdate} isTextArea={true} />

            <SectionTitle>Experience</SectionTitle>
            {experienceData.map((exp, index) => (
                <div key={`exp-${index}`} className="mb-4">
                    <p className="font-semibold text-gray-800">
                        <EditableField value={exp.title || 'N/A'} path={['experience', index, 'title']} onUpdate={onContentUpdate} />
                    </p>
                    <p className="italic text-gray-600">
                        <EditableField value={exp.company || 'N/A'} path={['experience', index, 'company']} onUpdate={onContentUpdate} />
                    </p>
                    <p className="text-xs text-gray-500 mb-1">
                        <EditableField value={exp.startDate || 'N/A'} path={['experience', index, 'startDate']} onUpdate={onContentUpdate} /> – {' '}
                        <EditableField value={exp.endDate || 'N/A'} path={['experience', index, 'endDate']} onUpdate={onContentUpdate} />
                    </p>
                    <ul className="list-disc list-inside mt-1 pl-4 space-y-1 text-gray-700">
                        {(exp.duties && exp.duties.length > 0) ? exp.duties.map((duty, dIndex) => (
                            <li key={`duty-${index}-${dIndex}`}>
                                <EditableField value={duty} path={['experience', index, 'duties', dIndex]} onUpdate={onContentUpdate} />
                            </li>
                        )) : <li><EditableField value="No duties listed." path={['experience', index, 'duties', 0]} onUpdate={onContentUpdate} /></li>}
                    </ul>
                </div>
            ))}

            <SectionTitle>Education</SectionTitle>
            {educationData.map((edu, index) => (
                <div key={`edu-${index}`} className="mb-3">
                    <p className="font-semibold text-gray-800">
                        <EditableField value={edu.course || 'N/A'} path={['education', index, 'course']} onUpdate={onContentUpdate} />
                    </p>
                    <p className="italic text-gray-600">
                        <EditableField value={edu.institution || 'N/A'} path={['education', index, 'institution']} onUpdate={onContentUpdate} />
                    </p>
                    <p className="text-xs text-gray-500">
                        <EditableField value={edu.startDate || 'N/A'} path={['education', index, 'startDate']} onUpdate={onContentUpdate} /> – {' '}
                        <EditableField value={edu.endDate || 'N/A'} path={['education', index, 'endDate']} onUpdate={onContentUpdate} />
                    </p>
                </div>
            ))}

            <SectionTitle>Additional Skills & Interests</SectionTitle>
            <ul className="list-disc list-inside pl-4 space-y-1 text-gray-700">
                {combinedSkillsAndInterests.map((item, index) => (
                    <li key={`skill-${index}`}>
                        <EditableField value={item} onUpdate={() => {}} path={[]} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CVPreview;
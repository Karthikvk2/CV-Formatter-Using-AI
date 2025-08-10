import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { EHS_HEADER_LOGO, EHS_FOOTER_LOGO } from './constants';
import { palatinoNormal, palatinoBold, palatinoItalic, palatinoBoldItalic } from './palatinoFont';

class PDFBuilder {
    constructor() {
        this.pdf = new jsPDF('p', 'pt', 'a4');
        this.y = 0;
        this.pageNum = 1;
        this.PAGE_TOP_MARGIN = 100;
        this.pageWidth = this.pdf.internal.pageSize.getWidth();
        this.pageHeight = this.pdf.internal.pageSize.getHeight();
        this.margin = 50;

        this.registerFonts();
        this.pdf.setFont('Palatino Linotype', 'normal');
    }

    registerFonts() {
        this.pdf.addFileToVFS('PalatinoLinotype-Regular.ttf', palatinoNormal);
        this.pdf.addFont('PalatinoLinotype-Regular.ttf', 'Palatino Linotype', 'normal');
        this.pdf.addFileToVFS('PalatinoLinotype-Bold.ttf', palatinoBold);
        this.pdf.addFont('PalatinoLinotype-Bold.ttf', 'Palatino Linotype', 'bold');
        this.pdf.addFileToVFS('PalatinoLinotype-Italic.ttf', palatinoItalic);
        this.pdf.addFont('PalatinoLinotype-Italic.ttf', 'Palatino Linotype', 'italic');
        this.pdf.addFileToVFS('PalatinoLinotype-BoldItalic.ttf', palatinoBoldItalic);
        this.pdf.addFont('PalatinoLinotype-BoldItalic.ttf', 'Palatino Linotype', 'bolditalic');
    }

    addHeaderAndFooter = () => {
        const pageCount = this.pdf.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            this.pdf.setPage(i);
            this.pdf.setFont('Palatino Linotype', 'normal');
            
            const headerLogoWidth = 200;
            const headerLogoHeight = 50;
            this.pdf.addImage(EHS_HEADER_LOGO, 'PNG', (this.pageWidth - headerLogoWidth) / 2, 15, headerLogoWidth, headerLogoHeight);
            
            const footerY = this.pageHeight - 100;
            try {
                const footerLogoWidth = 60;
                const footerLogoHeight = 40;
                this.pdf.addImage(EHS_FOOTER_LOGO, 'PNG', this.margin, footerY, footerLogoWidth, footerLogoHeight);
            } catch (error) { console.error('Error adding footer logo:', error.message); }
            
            const footerText = `Exclusive Household Staff Ltd, 52 Grosvenor Gardens, London, SW1W 0AU\nwww.exclusivehouseholdstaff.com Telephone: +44 (0) 203 358 7000 Director: Mr J R Pettman\nRegistered in England and Wales 7951775`;
            this.pdf.setFontSize(8);
            this.pdf.setTextColor(100, 100, 100);
            const footerLines = footerText.split('\n');
            footerLines.forEach((line, index) => {
                this.pdf.text(line, this.margin + 75, footerY + 12 + (index * 10));
            });
            
            this.pdf.setFontSize(8);
            this.pdf.setTextColor(150, 150, 150);
            this.pdf.text(`Page ${i}`, this.pageWidth / 2, this.pageHeight - 20, { align: 'center' });
            
            this.pdf.setTextColor(0, 0, 0);
            this.pdf.setFontSize(11);
        }
    };

    checkPageBreak = (height) => {
        const pageLimit = this.pageHeight - 120;
        if (this.y + height > pageLimit) {
            this.pdf.addPage();
            this.pageNum++;
            this.y = this.PAGE_TOP_MARGIN;
        }
    };

    printText = (text, options = {}) => {
        const { size = 11, style = 'normal', indent = 0, spaceAfter = 0, align = 'left' } = options;
        this.pdf.setFont('Palatino Linotype', style);
        this.pdf.setFontSize(size);
        this.pdf.setTextColor(0, 0, 0);
        const textX = align === 'center' ? this.pageWidth / 2 : this.margin + indent;
        const splitText = this.pdf.splitTextToSize(text || 'N/A', this.pageWidth - this.margin * 2 - indent);
        const textHeight = splitText.length * size * 1.2;
        this.checkPageBreak(textHeight);
        this.pdf.text(splitText, textX, this.y, { align });
        this.y += (splitText.length * size * 1.15) + spaceAfter;
    };

    save = (fileName) => {
        this.addHeaderAndFooter();
        this.pdf.save(fileName);
    }
}

export const exportToPdf = (formattedCv, candidatePhoto) => {
    const builder = new PDFBuilder();
    builder.y = builder.PAGE_TOP_MARGIN;

    builder.printText(formattedCv.name, { size: 24, style: 'bold', align: 'center' });
    builder.printText(formattedCv.jobTitle, { size: 14, align: 'center', spaceAfter: 15 });

    if (candidatePhoto) {
        try {
            const photoSize = 133;
            builder.checkPageBreak(photoSize + 20);
            builder.pdf.addImage(candidatePhoto, 'JPEG', (builder.pageWidth - photoSize) / 2, builder.y, photoSize, photoSize);
            builder.y += photoSize + 20;
        } catch (error) {
            console.error('Error adding candidate photo:', error);
            builder.y += 20;
        }
    }

    const details = [
        `Nationality: ${formattedCv.personalDetails?.nationality || 'N/A'}`, `Languages: ${formattedCv.personalDetails?.languages || 'N/A'}`,
        `Date of Birth: ${formattedCv.personalDetails?.dateOfBirth || 'N/A'}`, `Marital Status: ${formattedCv.personalDetails?.maritalStatus || 'N/A'}`,
        `${formattedCv.personalDetails?.nonSmoker || 'Non Smoker'}`, `${formattedCv.personalDetails?.drivingLicence || 'Full UK Driving Licence'}`
    ];
    details.forEach(detail => builder.printText(detail, { size: 11, spaceAfter: 2, align: 'center' }));
    builder.y += 20;

    builder.printText('Profile', { size: 12, style: 'bold', spaceAfter: 5 });
    builder.printText(formattedCv.profile, { size: 11, spaceAfter: 20 });
    builder.printText('Experience', { size: 12, style: 'bold', spaceAfter: 5 });
    formattedCv.experience?.forEach(exp => {
        builder.printText(`${exp.startDate} – ${exp.endDate}`, { size: 11, style: 'bold' });
        builder.printText(exp.title, { size: 11, style: 'bold' });
        builder.printText(exp.company, { size: 11, style: 'italic', spaceAfter: 5 });
        exp.duties?.forEach(duty => builder.printText(`• ${duty}`, { size: 11, indent: 15, spaceAfter: 2 }));
        builder.y += 15;
    });
    
    builder.printText('Education', { size: 12, style: 'bold', spaceAfter: 5 });
    formattedCv.education?.forEach(edu => {
        builder.printText(`${edu.startDate} – ${edu.endDate}`, { size: 11, style: 'bold' });
        builder.printText(edu.course, { size: 11 });
        builder.printText(edu.institution, { size: 11, style: 'italic', spaceAfter: 10 });
    });

    if (formattedCv.keySkills?.length > 0) {
        builder.y += 15;
        builder.printText('Key Skills', { size: 12, style: 'bold', spaceAfter: 5 });
        formattedCv.keySkills.forEach(item => builder.printText(`• ${item}`, { size: 11, indent: 15, spaceAfter: 2 }));
    }

    if (formattedCv.interests?.length > 0) {
        builder.y += 15;
        builder.printText('Interests', { size: 12, style: 'bold', spaceAfter: 5 });
        formattedCv.interests.forEach(item => builder.printText(`• ${item}`, { size: 11, indent: 15, spaceAfter: 2 }));
    }
    
    const firstName = formattedCv.name?.split(' ')[0] || 'Candidate';
    const candidateNumber = formattedCv.candidateId ? `(${formattedCv.candidateId})` : '';
    const sanitizedFirstName = firstName.replace(/[^a-zA-Z0-9\s\-_]/g, '');
    const sanitizedCandidateNumber = candidateNumber.replace(/[^a-zA-Z0-9\s\-_()]/g, '');
    const fileName = `${sanitizedFirstName} ${sanitizedCandidateNumber} Client CV.pdf`.trim().replace(/\s+/g, ' ');
    builder.save(fileName);
};

export const exportRegistrationForm = (formData) => {
    const doc = new jsPDF();

    doc.addFileToVFS('PalatinoLinotype-Regular.ttf', palatinoNormal);
    doc.addFont('PalatinoLinotype-Regular.ttf', 'Palatino Linotype', 'normal');
    doc.addFileToVFS('PalatinoLinotype-Bold.ttf', palatinoBold);
    doc.addFont('PalatinoLinotype-Bold.ttf', 'Palatino Linotype', 'bold');
    doc.addFileToVFS('PalatinoLinotype-Italic.ttf', palatinoItalic);
    doc.addFont('PalatinoLinotype-Italic.ttf', 'Palatino Linotype', 'italic');
    doc.addFileToVFS('PalatinoLinotype-BoldItalic.ttf', palatinoBoldItalic);
    doc.addFont('PalatinoLinotype-BoldItalic.ttf', 'Palatino Linotype', 'bolditalic');
    
    doc.setFont('Palatino Linotype', 'normal');

    const tableBody = [
        [{ content: 'Personal Information', colSpan: 2, styles: { fontStyle: 'bold', fillColor: '#f0f0f0' } }],
        ['Title:', formData.title], ['First Name:', formData.firstName], ['Last Name:', formData.lastName],
        ['Job Title:', formData.jobTitle], ['Date of Birth:', formData.dateOfBirth], ['Gender:', formData.gender],
        ['Preferred Pronouns:', formData.pronouns], ['Marital Status:', formData.maritalStatus],
        [{ content: 'Contact & Legal', colSpan: 2, styles: { fontStyle: 'bold', fillColor: '#f0f0f0' } }],
        ['Email Address:', formData.email], ['Mobile Telephone:', formData.mobile], ['Address:', formData.address],
        ['Nationality:', formData.nationality], ['Languages Spoken:', formData.languages], ['National Insurance No:', formData.niNumber],
        ['Right to Work in UK:', formData.rightToWorkUK],
        [{ content: 'Position & Preferences', colSpan: 2, styles: { fontStyle: 'bold', fillColor: '#f0f0f0' } }],
        ['Desired Annual Salary:', formData.desiredSalary], ['Current Notice Period:', formData.noticePeriod],
        ['Preferred Work Location:', formData.workLocation], ['Live In/Out Preference:', formData.liveInOut],
        [{ content: 'Candidate Checks', colSpan: 2, styles: { fontStyle: 'bold', fillColor: '#f0f0f0' } }],
        ['Willing to Travel?', formData.willingToTravel], ['Current DBS?', formData.hasDbs],
        ['Clean Driving Licence?', formData.cleanLicence], ['Smoke/Vape?', formData.smokes],
        ['Any Dependants?', formData.hasDependants], ['Any Pets?', formData.hasPets],
        ['Happy with Pets?', formData.happyWithPets], ['Criminal Record?', formData.criminalRecord],
        [{ content: 'Emergency Contact Details', colSpan: 2, styles: { fontStyle: 'bold', fillColor: '#f0f0f0' } }],
        ['Name:', formData.emergencyContact.name], ['Telephone:', formData.emergencyContact.telephone],
        ['Relationship:', formData.emergencyContact.relationship]
    ];

    autoTable(doc, {
        head: [[{ content: 'Candidate Registration Details', colSpan: 2, styles: { fontStyle: 'bold', fontSize: 14, halign: 'left' } }]],
        body: tableBody,
        startY: 80,
        theme: 'plain',
        margin: { top: 80, bottom: 60 },
        columnStyles: {
            0: { fontStyle: 'bold', cellWidth: 150 },
            1: { cellWidth: 'auto' },
        },
        didDrawPage: (data) => {
            const pageWidth = doc.internal.pageSize.getWidth();
            const headerLogoWidth = 200;
            const headerLogoHeight = 50;
            doc.addImage(EHS_HEADER_LOGO, 'PNG', (pageWidth - headerLogoWidth) / 2, 15, headerLogoWidth, headerLogoHeight);
        }
    });
    
    const finalY = doc.lastAutoTable.finalY;
    doc.setFont('Palatino Linotype', 'italic');
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    const certificationText = 'I hereby certify that the above information is true and correct to the best of my knowledge.';
    const dateText = `Dated: ${new Date().toLocaleDateString('en-GB')}`;
    
    doc.text(certificationText, 50, finalY + 40);
    doc.text(dateText, 50, finalY + 60);

    const fileName = `${formData.firstName}_${formData.lastName}_Registration_Form.pdf`;
    doc.save(fileName);
};
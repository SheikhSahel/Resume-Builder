import { Document, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Packer } from 'docx';
import { saveAs } from 'file-saver';
import type { ResumeData } from './types';

export const generateDOCX = async (data: ResumeData, filename: string = 'resume.docx') => {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        // Header - Name and Title
        new Paragraph({
          text: data.personalInfo.fullName,
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 },
        }),
        


        // Contact Information
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
          children: [
            ...(data.personalInfo.email ? [
              new TextRun({ text: '📧 ' + data.personalInfo.email + '  ' }),
            ] : []),
            ...(data.personalInfo.phone ? [
              new TextRun({ text: '📞 ' + data.personalInfo.phone + '  ' }),
            ] : []),
            ...(data.personalInfo.location ? [
              new TextRun({ text: '📍 ' + data.personalInfo.location }),
            ] : []),
          ],
        }),



        // Professional Summary
        ...(data.personalInfo.summary ? [
          new Paragraph({
            text: 'PROFESSIONAL SUMMARY',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          new Paragraph({
            text: data.personalInfo.summary,
            spacing: { after: 240 },
          }),
        ] : []),

        // Experience Section
        ...(data.customization.visibleSections.experience && data.experience.length > 0 ? [
          new Paragraph({
            text: 'PROFESSIONAL EXPERIENCE',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.experience.flatMap(exp => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: exp.jobTitle,
                  bold: true,
                  size: 24,
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [
                new TextRun({
                  text: exp.company,
                  italics: true,
                }),
                new TextRun({
                  text: ' | ',
                }),
                new TextRun({
                  text: `${exp.startDate} - ${exp.currentlyWorking ? 'Present' : exp.endDate}`,
                }),
              ],
            }),
            new Paragraph({
              text: exp.description,
              spacing: { after: 120 },
            }),
          ]),
        ] : []),

        // Education Section
        ...(data.customization.visibleSections.education && data.education.length > 0 ? [
          new Paragraph({
            text: 'EDUCATION',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.education.flatMap(edu => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: edu.degree,
                  bold: true,
                  size: 24,
                }),
                ...(edu.field ? [
                  new TextRun({ text: ' in ' }),
                  new TextRun({ text: edu.field, bold: true }),
                ] : []),
              ],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [
                new TextRun({
                  text: edu.institution,
                  italics: true,
                }),
                new TextRun({
                  text: ' | ',
                }),
                new TextRun({
                  text: edu.graduationDate,
                }),
              ],
            }),
            new Paragraph({
              text: '',
              spacing: { after: 120 },
            }),
          ]),
        ] : []),

        // Skills Section
        ...(data.customization.visibleSections.skills && data.skills.length > 0 ? [
          new Paragraph({
            text: 'SKILLS',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          new Paragraph({
            text: data.skills.map(s => s.name).join(' • '),
            spacing: { after: 240 },
          }),
        ] : []),

        // Certifications Section
        ...(data.customization.visibleSections.certifications && data.certifications.length > 0 ? [
          new Paragraph({
            text: 'CERTIFICATIONS',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.certifications.flatMap(cert => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: cert.name,
                  bold: true,
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 120 },
              children: [
                new TextRun({
                  text: cert.issuer,
                  italics: true,
                }),
                new TextRun({ text: ' | ' }),
                new TextRun({ text: cert.issueDate }),
              ],
            }),
          ]),
        ] : []),

        // Languages Section
        ...(data.customization.visibleSections.languages && data.languages.length > 0 ? [
          new Paragraph({
            text: 'LANGUAGES',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          new Paragraph({
            text: data.languages.map(l => `${l.name} (${l.proficiency})`).join(' • '),
            spacing: { after: 240 },
          }),
        ] : []),

        // Projects Section
        ...(data.customization.visibleSections.projects && data.projects.length > 0 ? [
          new Paragraph({
            text: 'PROJECTS',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.projects.flatMap(proj => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: proj.title,
                  bold: true,
                }),
                ...(proj.link ? [
                  new TextRun({ text: ' - ' }),
                  new TextRun({ text: proj.link, italics: true }),
                ] : []),
              ],
            }),
            new Paragraph({
              text: proj.description,
              spacing: { after: 60 },
            }),
            ...(proj.technologies ? [
              new Paragraph({
                text: `Technologies: ${proj.technologies}`,
                spacing: { after: 120 },
              }),
            ] : [
              new Paragraph({
                text: '',
                spacing: { after: 120 },
              }),
            ]),
          ]),
        ] : []),

        // Volunteer Section
        ...(data.customization.visibleSections.volunteer && data.volunteer.length > 0 ? [
          new Paragraph({
            text: 'VOLUNTEER EXPERIENCE',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.volunteer.flatMap(vol => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: vol.position,
                  bold: true,
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [
                new TextRun({
                  text: vol.organization,
                  italics: true,
                }),
                new TextRun({
                  text: ' | ',
                }),
                new TextRun({
                  text: `${vol.startDate} - ${vol.currentlyVolunteering ? 'Present' : vol.endDate}`,
                }),
              ],
            }),
            new Paragraph({
              text: vol.description,
              spacing: { after: 120 },
            }),
          ]),
        ] : []),

        // Awards Section
        ...(data.customization.visibleSections.awards && data.awards.length > 0 ? [
          new Paragraph({
            text: 'AWARDS & HONORS',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),
          ...data.awards.flatMap(award => [
            new Paragraph({
              spacing: { before: 120, after: 60 },
              children: [
                new TextRun({
                  text: award.title,
                  bold: true,
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 120 },
              children: [
                new TextRun({
                  text: award.issuer,
                  italics: true,
                }),
                ...(award.date ? [
                  new TextRun({ text: ' | ' }),
                  new TextRun({ text: award.date }),
                ] : []),
              ],
            }),
          ]),
        ] : []),
      ],
    }],
  });

  // Generate and download
  const blob = await Packer.toBlob(doc);
  saveAs(blob, filename);
};

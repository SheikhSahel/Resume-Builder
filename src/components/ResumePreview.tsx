import type { ResumeData } from '../types';
import { 
  ModernTemplate, 
  ClassicTemplate, 
  MinimalTemplate, 
  CreativeTemplate, 
  ProfessionalTemplate,
  ElegantTemplate,
  CompactTemplate,
  DetailedTemplate
} from './ResumeTemplates';

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  const renderTemplate = () => {
    switch (data.selectedTemplate) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'classic':
        return <ClassicTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'professional':
        return <ProfessionalTemplate data={data} />;
      case 'elegant':
        return <ElegantTemplate data={data} />;
      case 'compact':
        return <CompactTemplate data={data} />;
      case 'detailed':
        return <DetailedTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div id="resume-preview">{renderTemplate()}</div>
  );
};

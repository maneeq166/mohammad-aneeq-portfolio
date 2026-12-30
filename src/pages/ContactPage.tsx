import { ConsultationForm } from '../components/ConsultationForm';
import { ContactSection } from '../components/ContactSection';

export const ContactPage = () => {
  return (
    <div className="pt-20">
      <ContactSection>
        <ConsultationForm />
      </ContactSection>
    </div>
  );
};

import type { JourneyContent } from '../types';

export const journey: JourneyContent = {
  eyebrow: 'IV · Le parcours',
  title: 'Four movements, one quiet hand.',
  text: 'Six disciplines, one atelier. Each mandate is composed around the family — never around the programme.',
  steps: [
    {
      number: '01',
      icon: 'chat',
      title: 'Consultation privée',
      text: 'A confidential conversation — in Paris, at your\u00a0residence or by secure call — to understand your family, ambitions and timing.',
    },
    // DRAFT: the design only shows step 01. Edit steps 02 to 04 here.
    // With a single step left in this list the section stops pinning.
    {
      number: '02',
      icon: 'layers',
      title: 'Étude sur mesure',
      text: 'A senior partner compares the programmes that suit your family and sets out terms, thresholds and timing side by side.',
    },
    {
      number: '03',
      icon: 'shield',
      title: 'Constitution',
      text: 'We prepare the file, complete the due diligence and answer each government’s requirements on your behalf.',
    },
    {
      number: '04',
      icon: 'key',
      title: 'Remise en main',
      text: 'The passport or residence permit is placed in your hands, and the same partner stays with your family.',
    },
  ],
};

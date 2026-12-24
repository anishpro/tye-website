import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use — Tye",
  description: "Draft terms of use for Tye, adapted from legacy materials and pending review.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      {
        text: 'By using our family event management application (the "App"), you agree to these Terms of Use ("Terms"). If you do not agree to these Terms, do not use the App.',
      },
    ],
  },
  {
    title: "2. Use of the App",
    paragraphs: [
      { lead: "Eligibility:", text: "You must be at least 18 years old or have the consent of a parent or guardian to use the App." },
      { lead: "Account Creation:", text: "You are responsible for maintaining the confidentiality of your account credentials." },
      { lead: "Acceptable Use:", text: "You agree to use the App only for lawful purposes and in accordance with these Terms. You must not engage in any activity that could harm the App or other users." },
    ],
  },
  {
    title: "3. Content",
    paragraphs: [
      { lead: "User Content:", text: "You are responsible for the content you create and share on the App. You grant us a license to use, display, and distribute your content within the App." },
      { lead: "Prohibited Content:", text: "You must not post content that is illegal, offensive, or infringes on the rights of others." },
      { lead: "Content Removal:", text: "We reserve the right to remove content that violates these Terms." },
    ],
  },
  {
    title: "4. Intellectual Property",
    paragraphs: [
      { lead: "Our Content:", text: "The App and its content (excluding User Content) are owned by us and protected by copyright and other intellectual property laws." },
      { lead: "Your Content:", text: "You retain ownership of your User Content, but you grant us a license to use it as described in these Terms." },
    ],
  },
  {
    title: "5. Termination",
    paragraphs: [
      { text: "We may terminate your access to the App if you violate these Terms or for any other reason." },
    ],
  },
  {
    title: "6. Disclaimers",
    paragraphs: [
      { lead: "No Warranty:", text: 'The App is provided "as is" without any warranty of any kind.' },
      { lead: "Limitation of Liability:", text: "We are not liable for any damages arising from your use of the App." },
    ],
  },
  {
    title: "7. Governing Law",
    paragraphs: [
      {
        text: "These Terms are governed by the laws of the State of $$Your State], without regard to its conflict of law principles.",
      },
    ],
  },
  {
    title: "8. Changes to These Terms",
    paragraphs: [
      {
        text: "We may update these Terms from time to time. We will notify you of any material changes by posting the new Terms on our website or through the App.",
      },
    ],
  },
  {
    title: "9. Contact Us",
    paragraphs: [
      { text: "If you have any questions or concerns about these Terms, please contact us at help@gettye.com." },
    ],
  },
];

export default function TermsOfUsePage() {
  return <LegalPage title="Terms of Use" sections={sections} />;
}

import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — Tye",
  description: "Draft privacy policy for Tye, adapted from legacy materials and pending review.",
  robots: { index: false, follow: true },
};

const sections: LegalSection[] = [
  {
    title: "1. Introduction",
    paragraphs: [
      {
        text: 'tye ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share information when you use our family event management application (the "App").',
      },
    ],
  },
  {
    title: "2. Information We Collect",
    subsections: [
      {
        title: "2.1. Personal Information",
        paragraphs: [
          { lead: "Account Information:", text: "When you create an account, we collect your name, email address, password, and family details (e.g., names and ages of family members)." },
          { lead: "Profile Information:", text: "You can create profiles for parents and children, which may include names, photos, birthdays, and other relevant details." },
          { lead: "Event and Activity Data:", text: "We collect data related to events, holidays, activities, to-do lists, and grocery lists that you create and manage within the App." },
          { lead: "Contact Information:", text: "If you choose to import contacts, we may collect names and contact details from your address book." },
          { lead: "Communications:", text: "We collect information when you contact us for support or feedback." },
        ],
      },
      {
        title: "2.2. Usage Information",
        paragraphs: [
          { lead: "Log Data:", text: "We collect log data about your use of the App, including your IP address, device information, browser type, and pages visited." },
          { lead: "Analytics Data:", text: "We use analytics tools to collect data about how you use the App, such as features used, time spent, and interactions." },
        ],
      },
    ],
  },
  {
    title: "3. How We Use Your Information",
    paragraphs: [
      { lead: "Provide and Improve the App:", text: "We use your information to operate, maintain, and improve the App's functionality and user experience." },
      { lead: "Personalization:", text: "We use your data to personalize the App, such as suggesting relevant events, activities, and reminders." },
      { lead: "Communications:", text: "We send you notifications, updates, and support messages related to the App." },
      { lead: "Analytics:", text: "We analyze usage data to understand how users interact with the App and to improve our services." },
      { lead: "Legal Compliance:", text: "We may use your information to comply with legal obligations, such as responding to legal requests." },
    ],
  },
  {
    title: "4. How We Share Your Information",
    paragraphs: [
      { lead: "Within Your Family:", text: "Information you share within the App is visible to other family members in your account." },
      { lead: "Service Providers:", text: "We may share your information with third-party service providers who assist us with hosting, analytics, customer support, and other services. These providers are contractually obligated to protect your information." },
      { lead: "Legal Requirements:", text: "We may disclose your information if required by law or legal process." },
      { lead: "Business Transfers:", text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity." },
    ],
  },
  {
    title: "5. Data Security",
    paragraphs: [
      {
        text: "We implement reasonable security measures to protect your information from unauthorized access, use, or disclosure. However, no method of transmission over the internet is entirely secure, and we cannot guarantee absolute security.",
      },
    ],
  },
  {
    title: "6. Children's Privacy",
    paragraphs: [
      {
        text: "The App is designed for family use, which may include children. If you are a parent or guardian and believe your child has provided us with personal information without your consent, please contact us, and we will take steps to delete the information. We comply with the Children's Online Privacy Protection Act (COPPA) and similar laws globally.",
      },
    ],
  },
  {
    title: "7. International Data Transfers",
    paragraphs: [
      {
        text: "As we operate globally, your information may be transferred to and processed in countries outside your country of residence, which may have different data protection laws. We take steps to ensure your data is protected in accordance with this Privacy Policy.",
      },
    ],
  },
  {
    title: "8. Your Rights",
    paragraphs: [
      { lead: "Access and Correction:", text: "You have the right to access and correct your personal information." },
      { lead: "Deletion:", text: "You can request the deletion of your account and personal information." },
      { lead: "Opt-Out:", text: "You can opt-out of receiving promotional communications." },
      { lead: "Data Portability:", text: "You can request a copy of your data in a portable format." },
    ],
  },
  {
    title: "9. Data Retention",
    paragraphs: [
      {
        text: "We retain your information for as long as necessary to provide the App and fulfill the purposes described in this Privacy Policy, unless a longer retention period is required by law.",
      },
    ],
  },
  {
    title: "10. Changes to This Privacy Policy",
    paragraphs: [
      {
        text: "We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website or through the App.",
      },
    ],
  },
  {
    title: "11. Contact Us",
    paragraphs: [
      { text: "If you have any questions or concerns about this Privacy Policy, please contact us at help@gettye.com." },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" effectiveDate="April 20, 2025" sections={sections} />;
}

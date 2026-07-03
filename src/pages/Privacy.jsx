import LegalPage from './LegalPage'
import { COMPANY } from '../constants'

const sections = [
  {
    heading: 'Information We Collect',
    body: [
      'When you request a quote or contact us, we collect the details you provide — such as your name, phone number, email address, project details, budget, preferred start date and any images you choose to upload.',
      'We also collect limited technical information automatically, such as your browser type and pages visited, to help us improve our website.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    body: [
      'We use your information to respond to enquiries, prepare quotes, deliver our services, and keep you updated about your project. We may occasionally contact you about services that may be of interest, but only where you have agreed to this.',
      'We will never sell your personal data to third parties.',
    ],
  },
  {
    heading: 'Data Sharing',
    body: [
      'We only share your information with trusted suppliers and installers where it is necessary to deliver your project, and only to the extent required. All partners are expected to keep your data secure and confidential.',
    ],
  },
  {
    heading: 'Data Retention & Security',
    body: [
      'We keep your personal data only for as long as necessary to provide our services and meet our legal obligations. We take appropriate technical and organisational measures to protect your information against loss, misuse and unauthorised access.',
    ],
  },
  {
    heading: 'Your Rights',
    body: [
      'Under UK GDPR you have the right to access, correct or request deletion of your personal data, and to object to or restrict certain processing. To exercise any of these rights, please contact us using the details below.',
    ],
  },
  {
    heading: 'Cookies',
    body: [
      'Our website may use essential cookies to function correctly and analytics cookies to understand how visitors use the site. You can control cookies through your browser settings at any time.',
    ],
  },
]

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="1 July 2026"
      description={`This Privacy Policy explains how ${COMPANY.name} collects, uses and protects your personal information when you use our website or request our services.`}
      sections={sections}
    />
  )
}

import LegalPage from './LegalPage'
import { COMPANY } from '../constants'

const sections = [
  {
    heading: 'Quotations & Estimates',
    body: [
      'All quotations are provided free of charge and are valid for 30 days unless otherwise stated. Final pricing is confirmed once the design, materials and scope of work have been agreed in writing.',
    ],
  },
  {
    heading: 'Bookings & Deposits',
    body: [
      'A deposit may be required to secure your installation date and to cover the cost of bespoke materials. The deposit amount and payment schedule will be clearly set out in your quote before any work begins.',
    ],
  },
  {
    heading: 'Workmanship & Materials',
    body: [
      'We take great care to deliver a high standard of workmanship using quality materials. Our work is guaranteed, and manufacturer warranties on materials and appliances are passed on to you where applicable.',
    ],
  },
  {
    heading: 'Timelines',
    body: [
      'We provide estimated timelines in good faith and work hard to meet them. Occasionally, factors outside our control — such as supplier delays or unforeseen site conditions — may affect scheduling. We will always keep you informed.',
    ],
  },
  {
    heading: 'Cancellations',
    body: [
      'If you need to cancel or reschedule, please give us as much notice as possible. Deposits covering bespoke materials already ordered or manufactured may be non-refundable. Full details are provided with your quote.',
    ],
  },
  {
    heading: 'Liability',
    body: [
      'Nothing in these terms limits our liability where it would be unlawful to do so. Our total liability in connection with any project is limited to the value of the work carried out.',
    ],
  },
]

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      updated="1 July 2026"
      description={`These Terms & Conditions govern the services provided by ${COMPANY.name}. By requesting a quote or engaging our services, you agree to these terms.`}
      sections={sections}
    />
  )
}

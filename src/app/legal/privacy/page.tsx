import type { Metadata } from 'next'
import { LegalDocument } from '@/components/legal-document'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How McCaesar Technology Solutions handles personal information for Roomtral.',
}

const sections = [
  {
    heading: 'Who we are',
    body: [
      'Roomtral is a product of McCaesar Technology Solutions, GJ 45 Star Avenue, Opposite Ga North Municipal Hospital, Achimota, Greater Accra.',
      `For privacy questions, email ${site.contactEmail} or call ${site.phones.map((phone) => phone.label).join(' or ')}.`,
    ],
  },
  {
    heading: 'What this notice covers',
    body: [
      'This notice explains what personal information we collect on this website and when we provide Roomtral, why we use it, how long we keep it, and the rights you have under the Data Protection Act, 2012 (Act 843) of Ghana.',
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'From a demo request we collect your name, company name, business email, telephone number, and any message you choose to send, plus the fact that you agreed to these terms.',
      'If you become a customer, Roomtral also holds the account and property information your team enters, which can include guest, reservation, billing, and staff details. You decide what is entered. We also collect technical data such as IP address and browser type in server logs, used to keep the site secure.',
    ],
  },
  {
    heading: 'How we use it',
    body: [
      'We use a demo request to reply to you and, if you want to proceed, to arrange a walkthrough. We use customer information to provide Roomtral, support it, issue invoices, and keep the service secure.',
      'We do not sell personal information. We do not use it for automated decisions that produce legal effects. We will not send marketing you did not ask for. You can tell us to stop contacting you at any time.',
    ],
  },
  {
    heading: 'How long we keep it',
    body: [
      'We keep a demo enquiry while we are in conversation and for a short period afterwards so we have a record of what was asked. We keep customer records for the life of the service and for as long after that as tax and accounting rules require. We then delete or anonymise them.',
    ],
  },
  {
    heading: 'Where it is stored',
    body: [
      'We are based in Ghana. The website and Roomtral are hosted by service providers that may process information outside Ghana, including for application hosting and email. We take reasonable technical and organisational measures to protect personal information, and we require those providers to handle it only so they can support the service.',
    ],
  },
  {
    heading: 'Who we share it with',
    body: [
      'We share personal information with staff who need it to respond to you or to run Roomtral, and with hosting, email, and infrastructure providers acting on our instructions.',
      'We may also disclose information if the law, a court, or a competent authority in Ghana requires it.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'You may ask what personal information we hold about you, ask us to correct it, ask us to delete it where we have no ongoing reason to keep it, object to a particular use, and complain to the Data Protection Commission of Ghana (https://www.dataprotection.org.gh).',
      'Write to info@mccaesartechnology.com. We will respond within the time the Data Protection Act allows.',
    ],
  },
  {
    heading: 'Changes',
    body: [
      'We may update this notice when our service or the law changes. The current version is always this page.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalDocument
      kicker="Privacy"
      title="Privacy Policy"
      intro="McCaesar Technology Solutions respects the privacy of people who enquire about Roomtral and of the guests and staff whose details a customer stores in the product. We collect and use personal information only as described here, and in line with the Data Protection Act, 2012 (Act 843)."
      sections={sections}
    />
  )
}

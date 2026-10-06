import type { Metadata } from 'next'
import { LegalDocument } from '@/components/legal-document'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'MSA Schedule',
  description: 'Master services terms for Roomtral, a product of McCaesar Technology Solutions.',
}

const sections = [
  {
    heading: 'Who this covers',
    body: [
      'Supplier means McCaesar Technology Solutions, GJ 45 Star Avenue, Opposite Ga North Municipal Hospital, Achimota, Greater Accra. Client means the person or company named in a demo request, order, or later written confirmation.',
      'Roomtral means the hosted hotel and apartment management software. Hosted Services means access to Roomtral over the internet. User Data means information the Client or its users put into Roomtral, or ask us to put there.',
      'These terms, together with any order we both confirm, are the MSA Schedule. They become binding for a paid service when both sides confirm an order in writing. A demo request is a request for contact. It does not by itself start a paid subscription.',
    ],
  },
  {
    heading: 'Hosted services',
    body: [
      'From the go-live date we agree, we provide Roomtral with reasonable skill and care. We do not promise that access will be uninterrupted or free of errors.',
      'We are not responsible for a failure caused by the Client’s own systems, internet connection, or data, or where we suspend the service for planned maintenance, a serious breach (including non-payment), misuse that risks the service, or an event outside our reasonable control.',
      'If we miss the service level below, our obligation is to correct it promptly, which may include a temporary workaround. That correction is the Client’s remedy for that miss, except where the law does not allow a remedy to be limited.',
    ],
  },
  {
    heading: 'Licence',
    body: [
      'While the Client complies with these terms, we grant a non-exclusive, non-transferable licence for its authorised users to use Roomtral for the Client’s own property operations, within the limits of the order.',
      'The Client must not copy, resell, or reverse engineer Roomtral except where the law does not allow that restriction, and must not use it to build a competing product.',
    ],
  },
  {
    heading: 'Client responsibilities',
    body: [
      'The Client is responsible for deciding that Roomtral fits its needs, for its own devices and internet connection, for the accuracy and lawfulness of User Data, and for giving us the access and information we reasonably need to provide the service.',
      'The Client must not upload unlawful content, and must have the permissions required to store guest, staff, and other personal information in Roomtral.',
    ],
  },
  {
    heading: 'Payment',
    body: [
      'Fees are those set out in the order. Unless the order says otherwise, invoices are payable within 30 days in Ghana cedis, and fees are exclusive of taxes the Client must bear.',
      'The Client may not withhold an undisputed invoice because of a separate claim. If a sum is overdue, we may suspend the service and charge interest at the rate the laws of Ghana allow.',
    ],
  },
  {
    heading: 'Ownership',
    body: [
      'We and our licensors own Roomtral, its documentation, and materials we create for the service. The Client owns its User Data. We do not claim ownership of guest or staff records the Client stores in Roomtral.',
    ],
  },
  {
    heading: 'Term and ending the service',
    body: [
      'A paid term is the period in the order. Either party may end the service at the end of that term by written notice of at least 30 days, unless the order sets a different notice period.',
      'Either party may end immediately by written notice if the other commits a material breach and does not fix it within 30 days of notice, or immediately if the breach cannot be fixed. Failure to pay fees when due is a material breach.',
      'On ending, the licence stops. We will make User Data available for export for 90 days, then we may delete it. Clauses that should survive, including payment for amounts already due, confidentiality, ownership, and liability, continue to apply.',
    ],
  },
  {
    heading: 'Confidentiality and data',
    body: [
      'Each party keeps the other’s confidential information private and uses it only to perform this agreement, except where disclosure is required by law or is to staff and advisers who need to know and are bound to keep it confidential.',
      'For personal information the Client puts into Roomtral, the Client is the controller and we are the processor. We process it only to provide the service, keep it confidential, use appropriate security, and tell the Client if we become aware of a personal-data breach.',
      'We may use subprocessors who host or support Roomtral. We remain responsible for their handling of that data. The Privacy Policy explains how we handle personal information collected on this website, including a demo request.',
    ],
  },
  {
    heading: 'Liability',
    body: [
      'Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for any liability that the law of Ghana does not allow to be limited.',
      'Subject to that, neither party is liable for loss of profit, revenue, goodwill, or other indirect or consequential loss. Our total liability for a claim arising out of Roomtral is limited to the fees the Client paid for Roomtral in the 12 months before the claim arose.',
    ],
  },
  {
    heading: 'General',
    body: [
      'Neither party may transfer this agreement without the other’s written consent, except that we may transfer it to an affiliate on written notice as part of a reorganisation.',
      'Changes to a paid service must be agreed in writing, except that we may update Roomtral as part of ordinary maintenance and new releases.',
      'If a dispute arises, the parties will first try to resolve it through discussion. These terms are governed by the laws of the Republic of Ghana, and the courts of Ghana have jurisdiction.',
      `Notices may be sent by email to ${site.contactEmail}, or to the address either party has given in writing.`,
    ],
  },
  {
    heading: 'Schedule: service levels',
    body: [
      'We will use reasonable efforts to keep Roomtral available 99.5% of each calendar month. Planned maintenance, and outages caused by the Client’s systems, the public internet, or events outside our control, are excluded.',
      'Support hours are 08:00 to 17:00 GMT, Monday to Friday, excluding public holidays in Ghana. Contact us by email at info@mccaesartechnology.com or by the telephone numbers published on this website.',
      'We will acknowledge an incident that is our responsibility and work on it with urgency that matches its effect: a service that is down, or a critical function with no workaround, as soon as we reasonably can within support hours; a serious issue with a workaround next; minor issues after that. Hours outside the support window do not count toward those efforts.',
    ],
  },
]

export default function MsaPage() {
  return (
    <LegalDocument
      kicker="MSA Schedule"
      title="Terms for Roomtral"
      intro="These are the terms referred to when you request a demo or later take Roomtral as a hosted service from McCaesar Technology Solutions. They cover the software service only. They do not cover equipment hire or the sale of goods."
      sections={sections}
    />
  )
}

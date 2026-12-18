// Global FAQs, Nepal FAQs, legal page drafts and default site settings.
// Legal pages are DRAFTS: the business must review them (ideally with a
// lawyer) and replace the bracketed details before launch.

export const globalFaqs: { q: string; a: string }[] = [
  {
    q: "How do I book a taxi?",
    a: "Fill in the booking form with your pickup, drop, date and vehicle preference, or call or WhatsApp us. You will receive an enquiry ID immediately. Our team then checks vehicle availability and sends you a quotation; your booking is confirmed only after you accept the quotation and we confirm the vehicle.",
  },
  {
    q: "Can I book a one-way taxi?",
    a: "Yes. One-way cabs are available on many intercity routes. Choose \"One Way\" as the journey type and we will confirm availability and the fare for your route.",
  },
  {
    q: "Do you provide Nepal taxi services?",
    a: "Yes. We arrange road journeys from Gorakhpur, Varanasi, Lucknow, Delhi and other cities to Lumbini, Pokhara, Kathmandu, Muktinath and other Nepal destinations, and return trips from Nepal to India. Traveller documents, vehicle permits and cross-border charges are confirmed before booking.",
  },
  {
    q: "Can I book a Force Urbania?",
    a: "Yes. Force Urbania vans are available in several seating configurations, subject to availability in your city. Select Force Urbania as your vehicle preference and we will confirm.",
  },
  {
    q: "Do you provide Tempo Travellers?",
    a: "Yes. We offer Tempo Travellers from around 9 to 17 seats, larger Force Travellers for bigger groups, and luxury Maharaja Tempo Travellers with recliner seats.",
  },
  {
    q: "Can I book buses for group travel?",
    a: "Yes. We arrange mini buses, AC and non-AC coaches and luxury buses for weddings, pilgrimages, school trips and corporate events. Enquire early during the wedding season.",
  },
  {
    q: "How are taxi fares calculated?",
    a: "Outstation fares are usually calculated per kilometre with a minimum daily distance, plus a daily driver allowance. Some popular routes have fixed fares. Local hire is priced by hour and kilometre packages. Your quotation lists every component before you confirm.",
  },
  {
    q: "Are tolls and parking included?",
    a: "It depends on the quotation. Tolls, parking, state entry taxes and Nepal cross-border charges are either included or listed separately — your quotation will state clearly which applies.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancellation terms depend on the vehicle type and how close to departure you cancel. They are stated in your quotation and summarised on our Cancellation Policy page.",
  },
  {
    q: "How can I confirm my booking?",
    a: "After you accept the quotation, our team confirms the vehicle and shares the booking confirmation on WhatsApp or by phone. Driver and vehicle details are usually shared before the trip.",
  },
];

export const nepalFaqs: { q: string; a: string }[] = [
  {
    q: "Which documents do Indian travellers need for Nepal?",
    a: "Indian citizens do not need a visa for Nepal but should carry a valid Indian passport or Election Commission voter ID card. Rules for minors and for other nationalities differ. Requirements can change, so we confirm the current rules before your trip.",
  },
  {
    q: "Can an Indian taxi enter Nepal?",
    a: "Indian vehicles need a temporary entry permit (bhansar) issued by Nepal customs at the border, charged per day. Whether a particular commercial vehicle is eligible, and for how long, is confirmed before booking. In some cases a change of vehicle at the border is the better option.",
  },
  {
    q: "Which border crossing will we use?",
    a: "From Gorakhpur, Varanasi and Lucknow the usual crossing is Sonauli–Bhairahawa. Travellers from Bihar often use Raxaul–Birgunj, and western Nepal is reached via Rupaidiha–Nepalgunj. We recommend the crossing that best suits your route.",
  },
];

export const legalPages = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    body: `This privacy policy explains how [Legal business name] ("Local Taxi Service", "we") collects and uses personal information through localtaxiservice.in.

## Information we collect
When you submit a booking enquiry we collect your name, mobile number, WhatsApp number, email address (optional), travel details and any special requirements you provide.

## How we use it
- To respond to your enquiry, prepare quotations and arrange your journey.
- To contact you by phone, WhatsApp or email about your enquiry or booking.
- To keep records required for accounting and legal purposes.

We do not sell your personal information.

## Analytics and cookies
With your consent we use analytics cookies to understand how visitors use the website. You can decline these in the cookie banner; essential functionality still works.

## Sharing
We share only the details necessary with the driver or partner operator assigned to your trip.

## Retention
Enquiry and booking records are kept for as long as needed for the purposes above and to meet legal obligations.

## Your choices
You may ask us to access, correct or delete your personal information by contacting us using the details on our Contact page.

## Contact
[Business address, email and phone]

*Last updated: [date]*`,
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    body: `These terms apply to enquiries and bookings made with [Legal business name] through localtaxiservice.in, by phone or on WhatsApp.

## Enquiries and confirmation
Submitting the website form is an enquiry, not a confirmed booking. A booking is confirmed only after we share a quotation, you accept it, and we confirm vehicle availability.

## Fares and charges
Fares are as stated in your quotation. Unless the quotation says otherwise, tolls, parking, state entry taxes, Nepal cross-border permits and charges, and driver allowances are payable in addition to the base fare. Extra kilometres or hours beyond the quoted package are charged at the quoted rates.

## Travel documents
Passengers are responsible for carrying valid identity and travel documents, including for travel to Nepal.

## Conduct and safety
Drivers may refuse to carry prohibited items or continue a journey if passenger behaviour endangers safety. Smoking and alcohol consumption inside vehicles are not permitted.

## Delays
We are not liable for delays caused by traffic, weather, road closures, border formalities or other circumstances beyond our control.

## Changes and cancellations
See our Cancellation Policy.

## Contact
[Business address, email and phone]

*Last updated: [date]*`,
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    body: `This page summarises how cancellations and changes are handled. The specific terms that apply to your trip are stated in your quotation.

## Cancelling a confirmed booking
- Please inform us as early as possible by phone or WhatsApp.
- Cancellation charges, if any, depend on the vehicle type and how close to the pickup time you cancel. [Insert the business's cancellation slabs here.]
- Advance payments are refunded after deducting applicable charges. [Insert refund timeline.]

## Changes to your trip
Changes to dates, timings, route or vehicle are subject to availability and may change the fare.

## Cancellations by us
If we are unable to provide the confirmed vehicle, we will offer an alternative vehicle or a full refund of any advance paid.

## Weather and border closures
If a journey cannot proceed because of road closures, natural events or border restrictions, we will work with you on rescheduling or a fair refund.

*Last updated: [date]*`,
  },
];

export const defaultSettings = {
  businessName: "Local Taxi Service",
  phone: "",
  whatsapp: "919918001088",
  announcement: "Taxis, Tempo Travellers & buses across India and Nepal",
  heroEyebrow: "India & Nepal · Local · Outstation · Groups",
  aboutText:
    "Local Taxi Service arranges private cars, Tempo Travellers, Force Urbania vans and buses with experienced drivers for local, outstation and India–Nepal journeys. Based in eastern Uttar Pradesh, we specialise in pilgrimage circuits and cross-border travel between Gorakhpur and Nepal.",
  nepalIntro:
    "From the Gorakhpur gateway, we plan road journeys to Lumbini, Pokhara, Kathmandu, Muktinath and beyond — with vehicles suited to mountain roads and drivers familiar with the border crossings.",
  nepalAdvisory:
    "Cross-border travel requirements, traveller documents, vehicle permits and eligibility, and any applicable charges (such as Nepal vehicle entry fees) must be confirmed with our team before booking. Rules can change at short notice.",
  defaultSeoTitle: "Local Taxi Service | Taxi, Tempo Traveller & Bus Booking in India and Nepal",
  defaultSeoDescription:
    "Book local taxis, outstation cabs, Tempo Travellers, Force Urbania and buses across India and Nepal. Gorakhpur to Kathmandu, Pokhara and Lumbini specialists.",
};

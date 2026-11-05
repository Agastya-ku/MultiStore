export interface FaqItem {
  id: string;
  category: 'Customer' | 'Merchant' | 'General';
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is MultiStore?',
    answer: 'MultiStore is a hyperlocal discovery and pre-order platform that connects neighborhood residents with their trusted local shops (dairy, kirana, bakery, produce). Instead of waiting in line or paying inflated delivery markups, you can discover stores, save your favorites with a single QR scan, order while on your way home, and pick up your packed parcel in seconds without waiting.'
  },
  {
    id: 'faq-2',
    category: 'Customer',
    question: 'Do customers have to pay to use MultiStore?',
    answer: 'No, MultiStore is 100% free for customers. You pay the exact same fair store prices you would pay at the physical shop counter. There are no convenience fees, platform surcharges, or hidden delivery costs.'
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'How does the QR code work?',
    answer: 'Every participating shop has a permanent MultiStore QR code placed on their counter or storefront. When you scan it with your phone camera, that shop is instantly saved to your personal My Shops collection. From then on, you can view their catalog, check live prices, and order ahead from anywhere.'
  },
  {
    id: 'faq-4',
    category: 'Customer',
    question: 'Can I order from my regular local shop?',
    answer: 'Yes! If your favorite neighborhood shop is already on MultiStore, you can scan their code or find them by location. If they are not yet registered, you can share MultiStore with them or request them via the app, and our team will help onboard their digital storefront in minutes.'
  },
  {
    id: 'faq-5',
    category: 'Merchant',
    question: 'Can shopkeepers change their own prices?',
    answer: 'Absolutely. Shopkeepers have complete and autonomous control over their digital catalog. Using the simple MultiStore Merchant dashboard, they can update product prices, adjust package sizes, add daily specials, or update store timings in real time with a single tap.'
  },
  {
    id: 'faq-6',
    category: 'Customer',
    question: 'What happens if something is out of stock?',
    answer: 'Shopkeepers can instantly toggle products to "Out of Stock" from their dashboard so customers cannot order unavailable items. If an item runs out right as an order is placed, the shopkeeper can notify the customer immediately before confirming the parcel.'
  },
  {
    id: 'faq-7',
    category: 'General',
    question: 'Does MultiStore deliver?',
    answer: 'MultiStore is intentionally built for self-pickup and pre-ordering ("Order On Your Way"). By focusing on pickup, we eliminate high delivery fees, third-party delivery delays, and middleman markups while keeping local commerce personal, fast, and sustainable.'
  },
  {
    id: 'faq-8',
    category: 'Customer',
    question: 'How does pickup work?',
    answer: 'When you place an order, you select "I\'m arriving in 5–10 min" (or a chosen time). The shopkeeper receives the ticket and packs your items in advance. When you reach the store, you show your 4-digit pickup code (e.g. LC-2048) or QR, take your ready bag, and leave within 15 seconds!'
  },
  {
    id: 'faq-9',
    category: 'Merchant',
    question: 'How much does it cost for shopkeepers?',
    answer: 'Shopkeepers can start completely free for their first 50 orders with no setup fee or credit card. Afterwards, our transparent subscription plans start at just ₹299/month for unlimited orders, customer analytics, and 1-tap reordering tools.'
  },
  {
    id: 'faq-10',
    category: 'Merchant',
    question: 'Can any local store join?',
    answer: 'Yes! Any neighborhood retail business—including dairies, kirana & provision stores, bakeries, vegetable & fruit vendors, sweet shops, pharmacies, stationery stores, and pet supply shops—can register, generate their QR code, and start accepting pre-orders.'
  }
];

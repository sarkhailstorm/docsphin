export const site = {
  name: 'Docsphin',
  tagline: 'Tools that never upload your files',
  description:
    'Open-source PDF tools, free to use. Merge, split, compress, protect, and swap between PDF, Word and Excel. Everything runs in your browser — your files are never uploaded.',
  url: 'https://docsphin.vercel.app',
  repo: 'https://github.com/sarkhailstorm/docsphin',
  repoBranch: 'main',
  // Public token, not a secret: it ships in the page source
  googleSiteVerification: 'WOX1L5jSTNu4UD1pxP5jF9KDokyG2cRlziKz1Cqxbb0',
} as const;

export const author = {
  name: 'Sarkhail',
  github: 'https://github.com/sarkhailstorm',
  since: 2026,
} as const;

export type SupportRoute = {
  id: string;
  url: string;
  title: string;
  who: string;
  provider: string;
  providerUrl: string;
  privacyUrl: string;
  // Set when the payment page shows a different name, so a donor is not caught out
  shownAs?: string;
};

// PayPal first: its merchant terms ask for placement at least equal to any other method
export const support = {
  label: 'Donate',
  href: '/donate',
  routes: [
    {
      id: 'world',
      url: 'https://www.paypal.com/ncp/payment/TAAQ6AS2ELBSJ',
      title: 'Donate in US dollars',
      who: 'anywhere outside India',
      provider: 'PayPal',
      providerUrl: 'https://www.paypal.com',
      privacyUrl: 'https://www.paypal.com/uk/legalhub/privacy-full',
    },
    {
      id: 'india',
      url: 'https://razorpay.me/@freesecurekit',
      title: 'Donate in rupees',
      who: 'India',
      provider: 'Razorpay',
      providerUrl: 'https://razorpay.com',
      privacyUrl: 'https://razorpay.com/privacy',
      shownAs: 'FreeSecureKit',
    },
  ] as readonly SupportRoute[],
} as const;

export const donationsConfigured: boolean = support.routes.some((r) => r.url.length > 0);

export const supportProviders: readonly string[] = support.routes.map((r) => r.provider);

export const business = {
  legalName: '',
  email: 'hello@fernpal.com',
  phone: '',
  hours: '',
  address: {
    line1: '',
    line2: '',
    city: '',
    state: '',
    postcode: '',
    country: '',
  },
} as const;

export const contactEmailConfigured: boolean = (business.email as string).length > 0;
export const contactPhoneConfigured: boolean = (business.phone as string).length > 0;
export const addressConfigured: boolean = (business.address.line1 as string).length > 0;
export const legalNameConfigured: boolean = (business.legalName as string).length > 0;

export function traderName(): string {
  return legalNameConfigured ? business.legalName : author.name;
}

export type LegalPageId =
  | 'about'
  | 'contact'
  | 'pricing'
  | 'terms'
  | 'privacy'
  | 'refunds'
  | 'shipping';

export const legalPages: readonly {
  id: LegalPageId;
  href: string;
  title: string;
  blurb: string;
}[] = [
  { id: 'about', href: '/about', title: 'About', blurb: 'Who makes Docsphin, and why.' },
  { id: 'contact', href: '/contact', title: 'Contact', blurb: 'How to reach us.' },
  { id: 'pricing', href: '/pricing', title: 'Pricing', blurb: 'What it costs: nothing.' },
  { id: 'terms', href: '/terms', title: 'Terms', blurb: 'What you agree to by using the site.' },
  {
    id: 'privacy',
    href: '/privacy',
    title: 'Privacy',
    blurb: 'Exactly what happens to your files and your data.',
  },
  {
    id: 'refunds',
    href: '/refunds',
    title: 'Refunds',
    blurb: 'Cancelling or refunding a contribution.',
  },
  {
    id: 'shipping',
    href: '/shipping',
    title: 'Delivery',
    blurb: 'Nothing is posted to you. What that means.',
  },
] as const;

export function sourceUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${site.repo}/blob/${site.repoBranch}/${clean}`;
}

export type ToolId = 'pdf-tools';

export type Tool = {
  id: ToolId;
  name: string;
  href: string;
  blurb: string;
  description: string;
  icon: string;
  source: string;
  tags: readonly string[];
};

export const tools: readonly Tool[] = [
  {
    id: 'pdf-tools',
    name: 'PDF Tools',
    href: '/tools/pdf-tools',
    blurb: 'Merge, split, organise and shrink PDFs, add page numbers, a watermark or a password, and swap between PDF, Word, Excel and JPG.',
    description:
      'Join PDFs, put their pages in any order, turn pages the right way up and drop the ones you do not need. Shrink a file to fit an upload limit, number the pages, stamp a watermark across them, lock a PDF with a password or take one off a bank statement. Turn photos into a PDF or pages into JPGs, and swap between PDF, Word and Excel.',
    icon: 'FileStack',
    source: 'src/app/tools/pdf-tools/page.tsx',
    tags: [
      'Merge & organise',
      'Compress to a size',
      'Page numbers & watermarks',
      'Protect & unlock',
      'PDF to JPG',
      'Word & Excel to PDF and back',
    ],
  },
] as const;

export function getTool(id: ToolId): Tool {
  const tool = tools.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool: ${id}`);
  return tool;
}

export const privacyBadge = 'Everything happens on your device — your files are never uploaded';

// Search and AI answer pages. Copy is verbatim from OA's approved deck
// (site-question-pages-copy-2026-12-21.md, Phrase Book v3.13 section 3i).
// Do not edit wording here without an OA approval.
// `answer` holds the first two sentences exactly as shown on the page; the
// FAQPage schema reuses it word for word. `answerMore` finishes the paragraph.

export type Prong = 'running' | 'selling';

export interface QuestionPage {
  slug: string;
  prong: Prong;
  h1: string;
  answer: string;
  answerMore?: string;
  // Paragraphs after the answer. Each may start with a bold lead-in.
  body: { lead?: string; html: string }[];
  proof?: string;
  source?: string;
  ctaResult: string;
}

export const SECTOR_LINE =
  'construction and the trades, professional services, manufacturing (food and beverage included), wealth management and software';

export const NO_SALE_LINE =
  "We don't sell companies, find buyers or promise a sale price or a multiple.";

export const CALENDLY = 'https://calendly.com/russell-decisive/30min';

const DIAG = '<a href="/diagnostic">Decision Diagnostic</a>';
const SCAN = '<a href="/scan">Sellable-Numbers Scan</a>';

export const questionPages: QuestionPage[] = [
  {
    slug: 'revenue-up-profit-flat',
    prong: 'running',
    h1: "Revenue is up. Why isn't profit?",
    answer:
      "Usually because some customers and products cost more to serve than they pay, and growth hides it until cash gets tight. Your books report profit in total; they don't show margin by customer after the cost to serve, which is where the gap sits.",
    body: [
      {
        lead: 'Where it usually hides.',
        html: 'Accounts priced years ago that now sit below their cost to serve. Freight or delivery absorbed on small orders. On-time delivery bought with overtime nobody priced. Each looks small on its own line and adds up across a year.',
      },
      {
        lead: 'How we find it.',
        html: `In the 14-day ${DIAG} we rank every customer by margin after the cost to serve them, put a dollar figure on each leak, and name the first three moves. To see where this year's extra revenue went on your own numbers, use <a href="/where-the-revenue-went">Where did this year's extra revenue go?</a>`,
      },
    ],
    proof: "A $15M manufacturer whose largest customer was its least profitable; margins moved from 15% to 22%.",
    ctaResult: 'which customers are carrying the rest',
  },
  {
    slug: 'which-customers-make-money',
    prong: 'running',
    h1: 'Which of my customers actually make money?',
    answer:
      'The ones whose margin stays positive after everything it costs to serve them: discounts, freight, rework, support time and payment terms. Revenue says who is big.',
    answerMore: 'Margin after cost to serve says who is good.',
    body: [
      {
        html: 'Most owners rank customers by the first and never see the second. When we put the two side by side, every customer lands in one of four places: grow, protect, fix or release, and reprice. The bottom right is where margin leaks, and it often holds a name you\'d call a top account.',
      },
      {
        lead: 'What changes when you know.',
        html: 'You price the next renewal on cost, not habit. You stop chasing revenue that costs you money. And if you ever sell, a buyer sees the same map, so it pays to have drawn it first.',
      },
    ],
    ctaResult: 'a first look at which accounts pay you and which cost you',
  },
  {
    slug: 'when-you-need-cfo-help',
    prong: 'running',
    h1: 'When does a company our size need CFO-level help?',
    answer:
      'When a decision on the table is bigger than your numbers can answer: a price, a hire, an expansion, a bank renewal, a sale or a succession. We work with owner-led companies from $5M to $50M in revenue, where those calls carry real money and the books still only report what happened.',
    body: [
      {
        lead: "Three signs it's time.",
        html: 'Revenue is up and profit is flat. Cash is tight even though the company is growing. A big call is coming and there is no number behind it.',
      },
      {
        lead: 'What it looks like.',
        html: 'It starts with a 14-day Find, fixed in price and guaranteed. If it fits, the 90-Day Decision Resolution installs a weekly, monthly and quarterly rhythm: Weekly &middot; Cash, Monthly &middot; Decisions, Quarterly &middot; Proof. The Decision Partnership keeps it running. It is not bookkeeping on its own.',
      },
    ],
    ctaResult: 'at least one named action',
  },
  {
    slug: 'cash-next-13-weeks',
    prong: 'running',
    h1: 'Will we have the cash we need?',
    answer:
      "Forecast it week by week for the next 13 weeks, and check it every week against a minimum-cash floor. A monthly profit and loss statement can show a profit while the bank balance falls, because it doesn't show when customers pay and when bills come due.",
    body: [
      {
        lead: 'What the weekly view adds.',
        html: 'The receipts you can count on, the payments you can\'t move, and the week the floor gets tested, early enough to act on. Most of the fix sits in working capital: how fast customers pay, how much inventory sits on the shelf, and when you pay vendors.',
      },
    ],
    proof: 'A $30M services firm: $380K of working capital recovered and the monthly close cut from 22 days to 3, in 90 days.',
    ctaResult: 'the weeks that test your cash floor',
  },
  {
    slug: 'fix-before-a-sale',
    prong: 'selling',
    h1: 'What should I fix in my numbers before a sale?',
    answer:
      'Fix what a buyer will test first: earnings they can believe, add-backs you can support, margin by customer, and a company that runs without you in the middle of it. Accurate and ugly beats polished and untrustworthy.',
    answerMore: 'Buyers know the difference.',
    body: [
      {
        lead: 'The two numbers.',
        html: 'A sale price is a multiple times earnings. We work both numbers. Earnings move with pricing, mix and true margin. The multiple moves with how believable the numbers are, how concentrated the customers are, and how much the company depends on the owner.',
      },
      {
        lead: 'Where to start.',
        html: `The ${SCAN} shows you your company the way a buyer will, in dollars, in 14 days, then names what to fix first.`,
      },
    ],
    proof: "A $25M consumer products manufacturer whose owner didn't trust the P&L behind the bankers' estimate; the work roughly doubled the modeled exit value.",
    ctaResult: 'what a buyer would test first',
  },
  {
    slug: 'what-diligence-finds',
    prong: 'selling',
    h1: 'What will a buyer take off my price in diligence?',
    answer:
      "Whatever they can't believe: add-backs without support, earnings that depend on the owner, a few customers carrying too much of the revenue, and a working capital number that comes in short at close. Some of it lowers the multiple; some comes straight off the price at closing.",
    body: [
      {
        lead: 'The working capital line.',
        html: 'Most deals adjust the price at close for the receivables plus inventory, less payables, you leave in the business. Buyers won the final adjustment in 51% of deals and sellers in 38%; the median buyer claim was 0.27% of the price, and about one deal in ten saw a buyer claim of 1% or more.',
      },
      {
        lead: 'Find it first.',
        html: 'A QoE tests the numbers right before a sale. We fix them first, and keep them right through the 12 to 24 months before market, so the QoE passes. See what a price leaves you in <a href="/price-to-wire">Price to wire</a>.',
      },
    ],
    source: 'Source: SRS Acquiom, 2026 Working Capital PPA Study, deals of $50M or less.',
    ctaResult: 'the add-backs a buyer would strike',
  },
  {
    slug: 'how-long-to-get-ready',
    prong: 'selling',
    h1: 'How long does it take to get ready to sell?',
    answer:
      "Plan on 12 to 24 months from true numbers to market. The trailing-twelve clock doesn't start until the numbers are true.",
    answerMore: 'Every month you wait moves the sale date a month.',
    body: [
      {
        html: `Most owners aren't waiting for the right market. They're waiting for numbers they'd be willing to show. The work runs in three steps: a 14-day <a href="/scan">Scan</a> to see the company the way a buyer will, 90 days to put a rhythm in place that keeps the numbers true, then the Exit-Value Partnership through the months before market, building the value the Scan found and the trend a buyer will pay for.`,
      },
    ],
    ctaResult: 'where your trailing-twelve clock stands',
  },
  {
    slug: 'a-buyer-called',
    prong: 'selling',
    h1: 'A buyer just called. What should I do first?',
    answer:
      'Before you react to a number, know two things: what your numbers will show when the buyer checks them, and what the price leaves you after escrow, debt and deal costs. Both change how you answer the call.',
    body: [
      {
        lead: 'Walk the price to the wire.',
        html: '<a href="/price-to-wire">Price to wire</a> takes a price and shows what reaches your account, line by line. It runs in your browser and nothing you type is stored.',
      },
      {
        lead: 'See what the buyer will see.',
        html: `The ${SCAN} shows you your company the way a buyer will, in dollars, in 14 days. Take both to your CPA, your attorney and the advisor on your deal.`,
      },
    ],
    ctaResult: 'what your numbers will show a buyer',
  },
];

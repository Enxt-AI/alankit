import { getFeaturedStock } from "@/lib/featured-stocks";

export type StockDetail = {
  id: string;
  ticker: string;
  name: string;
  price: number;
  currency: string;
  changeAmount: string;
  changePercent: string;
  isPositive: boolean;
  exchange: string;
  lastUpdated: string;
  cin: string;
  status: string;
  minimumOrder: string;
  boardOfDirectors: { name: string; role: string }[];
  logoBg: string;
  logoText?: string;
  logoType: "ace" | "adaro" | "arto" | "goto" | "initial";
  initial?: string;
  technicalRating: {
    label: string;
    score: number;
    color: string;
  };
  analystRating: {
    label: string;
    score: number;
    color: string;
  };
  stats: {
    marketCap: string;
    marketCapCurrency?: string;
    dividendYield: string;
    basicEps: string;
    basicEpsCurrency?: string;
    peRatio: string;
    netIncome: string;
    netIncomeCurrency?: string;
    revenue: string;
    revenueCurrency?: string;
    sharesFloat: string;
    sharesFloatCurrency?: string;
    beta: string;
    bookValue: string;
    debtToEquity: string;
    faceValue: string;
  };
  companyProfile: {
    about: string;
    aboutExtended: string;
    sector: string;
    industry: string;
    ceo: string;
    website: string;
    isin: string;
    pan: string;
    address: string;
    rta: string;
  };
  series1M: number[];
};

function featuredBase(id: string) {
  const stock = getFeaturedStock(id);
  if (!stock) {
    throw new Error(`Unknown featured stock: ${id}`);
  }

  return {
    id: stock.id,
    ticker: stock.ticker,
    name: stock.name,
    price: stock.numericPrice,
    currency: "INR",
    changeAmount: stock.changeAmount,
    changePercent: stock.change,
    isPositive: stock.isPositive,
    exchange: "Indian Unlisted / Pre-IPO Market",
    lastUpdated: "Today, 15:30 IST",
    status: "Active",
    minimumOrder: "1 share",
    logoBg: stock.logoBg,
    logoText: stock.logoLabel,
    logoType: "initial" as const,
    initial: stock.ticker.charAt(0),
  };
}

function statsFromFeatured(id: string, stats: Omit<StockDetail["stats"], "marketCap" | "dividendYield">) {
  const stock = getFeaturedStock(id);
  if (!stock) {
    throw new Error(`Unknown featured stock: ${id}`);
  }

  return {
    marketCap: stock.marketCap.replace("₹", ""),
    marketCapCurrency: "INR",
    dividendYield: stock.dividendYield,
    ...stats,
  };
}

export const stocksCatalog: StockDetail[] = [
  {
    ...featuredBase("cial"),
    cin: "U63033KL1994PLC007803",
    boardOfDirectors: [
      { name: "Suhas Shivanna", role: "Managing Director" },
      { name: "Pinarayi Vijayan", role: "Nominee Director" },
      { name: "Punnadath Rajeeve", role: "Director" },
      { name: "Babu Erumala Mathew", role: "Director" },
      { name: "Aruna Sundararajan", role: "Director" },
      { name: "Yusuffali Musaliam Veettil Abdul Kader", role: "Director" },
    ],
    technicalRating: {
      label: "Strong Buy",
      score: 82,
      color: "#2563EB",
    },
    analystRating: {
      label: "Buy",
      score: 76,
      color: "#4D9A78",
    },
    stats: statsFromFeatured("cial", {
      basicEps: "10.24",
      basicEpsCurrency: "INR",
      peRatio: "43.0",
      netIncome: "489.8 Cr",
      netIncomeCurrency: "INR",
      revenue: "1,064.8 Cr",
      revenueCurrency: "INR",
      sharesFloat: "47.82 Cr",
      sharesFloatCurrency: "shares",
      beta: "0.72",
      bookValue: "52.85",
      debtToEquity: "0.16",
      faceValue: "10",
    }),
    companyProfile: {
      about:
        "Cochin International Airport Limited (CIAL), as per its credit rating report, was the first airport in India to be built under a Public-Private Partnership (PPP), with equity participation from the airport users as well as the public, Non-Resident Indians (NRIs), the Government of Kerala (GoK), and the airport service providers...",
      aboutExtended:
        " It offers meet and greet, parking, airport lounges, self baggage drop, and baggage wrapping. The company was incorporated in 1994 and has its registered office located in Kerala.",
      sector: "Infrastructure",
      industry: "Airport Operations & Infrastructure",
      ceo: "Suhas Shivanna",
      website: "www.cial.aero",
      isin: "INE02KH01019",
      pan: "AAACC9658B",
      address:
        "Room No. 35, 4th Floor, GCDA Commercial Complex, Marine Drive, Kochi, Ernakulam, Kerala - 682031",
      rta: "SKDC Consultants",
    },
    series1M: [
      404, 408, 406, 411, 409, 414, 412, 417, 415, 420, 418, 423, 421, 426,
      424, 429, 427, 431, 428, 433, 431, 435, 432, 436, 434, 438, 436, 440,
    ],
  },
  {
    ...featuredBase("msei"),
    cin: "U65999MH2008PLC185856",
    boardOfDirectors: [
      { name: "Joseph Massey", role: "Managing Director" },
      { name: "Trishna Guha", role: "Director" },
      { name: "Rakesh Kumar Srivastava", role: "Director" },
      { name: "Dinesh Chander Patwari", role: "Director" },
      { name: "Gopal Krishna Pillai", role: "Nominee Director" },
      { name: "Padmanabh Ramchandra Barpande", role: "Director" },
    ],
    technicalRating: {
      label: "Buy",
      score: 66,
      color: "#2563EB",
    },
    analystRating: {
      label: "Hold",
      score: 54,
      color: "#D97706",
    },
    stats: statsFromFeatured("msei", {
      basicEps: "-0.31",
      basicEpsCurrency: "INR",
      peRatio: "0",
      netIncome: "-34.2 Cr",
      netIncomeCurrency: "INR",
      revenue: "4.3 Cr",
      revenueCurrency: "INR",
      sharesFloat: "109.95 Cr",
      sharesFloatCurrency: "shares",
      beta: "0.64",
      bookValue: "3.61",
      debtToEquity: "0.00",
      faceValue: "1",
    }),
    companyProfile: {
      about:
        "Metropolitan Stock Exchange of India Limited (MSEIL) is an electronic platform for trading in capital markets, futures and options, currency derivatives, and debt market segments...",
      aboutExtended:
        " The company's products include equities, currency derivatives, interest rate derivatives, and initial public offerings. MSEIL has also received in-principle approval from SEBI for operating an SME trading platform. The company was incorporated in 2008 and has its registered office located in Mumbai, Maharashtra.",
      sector: "Finance",
      industry: "Stock Exchange & Capital Markets",
      ceo: "Joseph Massey",
      website: "www.msei.in",
      isin: "INE312K01010",
      pan: "AAFCM6942F",
      address:
        "205(A), 2nd Floor, Piramal Corporate Park, Kamani Junction, LBS Road, Kurla (West), Mumbai, Maharashtra - 400070",
      rta: "KFin Technologies",
    },
    series1M: [
      6.08, 6.12, 6.1, 6.16, 6.14, 6.21, 6.18, 6.25, 6.22, 6.29, 6.26, 6.33,
      6.3, 6.37, 6.34, 6.41, 6.38, 6.45, 6.42, 6.49, 6.46, 6.53, 6.5, 6.58,
      6.55, 6.62, 6.66, 6.64, 6.71, 6.68, 6.74, 6.71, 6.77, 6.85,
    ],
  },
  {
    ...featuredBase("ncdex"),
    cin: "U51909MH2003PLC140116",
    boardOfDirectors: [
      { name: "Arun Raste", role: "Managing Director" },
      { name: "Ashish Bahuguna", role: "Director" },
      { name: "Hemant Ratnakar Adarkar", role: "Director" },
      { name: "Amalorpavanathan Rangasamy", role: "Director" },
      { name: "Rakesh Kapur", role: "Nominee Director" },
      { name: "Prem Kumar Malhotra", role: "Director" },
    ],
    technicalRating: {
      label: "Buy",
      score: 70,
      color: "#2563EB",
    },
    analystRating: {
      label: "Buy",
      score: 68,
      color: "#4D9A78",
    },
    stats: statsFromFeatured("ncdex", {
      basicEps: "29.30",
      basicEpsCurrency: "INR",
      peRatio: "9.7",
      netIncome: "262.8 Cr",
      netIncomeCurrency: "INR",
      revenue: "24.5 Cr",
      revenueCurrency: "INR",
      sharesFloat: "8.97 Cr",
      sharesFloatCurrency: "shares",
      beta: "0.58",
      bookValue: "68.67",
      debtToEquity: "0.00",
      faceValue: "10",
    }),
    companyProfile: {
      about:
        "National Commodity and Derivatives Exchange Limited (NCDEL) operates an online multi-commodity exchange in India...",
      aboutExtended:
        " Its commodity exchange platform enables market participants to trade in a spectrum of commodities, including agricultural products such as cereals and pulses, fibres, guar complex, plantation products, oil and oilseeds, soft sugar and guar, spices, and others; and non-agricultural products such as metals, precious metals, and energy products. The company also provides collateral management, logistics and supply chain management, and clearing and settlement services.",
      sector: "Finance",
      industry: "Commodity Derivatives Exchange",
      ceo: "Arun Raste",
      website: "www.ncdex.com",
      isin: "INE127G01010",
      pan: "AABCN7696K",
      address:
        "1st Floor, Akruti Corporate Park, Near G. E. Garden, LBS Road, Kanjurmarg (West), Mumbai, Maharashtra - 400078",
      rta: "Company Secretarial Department",
    },
    series1M: [
      332, 328, 330, 324, 326, 320, 322, 316, 318, 312, 314, 308, 310, 304,
      306, 300, 302, 297, 299, 294, 296, 291, 293, 288, 290, 286, 289, 284,
    ],
  },
  {
    ...featuredBase("polymatech"),
    cin: "U32107TN2007PLC063706",
    boardOfDirectors: [
      { name: "Sikayanaidu Manickam Manickam", role: "Managing Director" },
      { name: "Hidenobu Hitotsumatsu", role: "Director" },
      { name: "Toshihiro Nishihira", role: "Nominee Director" },
      { name: "Kenji Komaki", role: "Nominee Director" },
      { name: "Yoshihiko Okubo", role: "Nominee Director" },
      { name: "Rajesh Seenivasan", role: "Director" },
    ],
    technicalRating: {
      label: "Buy",
      score: 72,
      color: "#2563EB",
    },
    analystRating: {
      label: "Buy",
      score: 70,
      color: "#4D9A78",
    },
    stats: statsFromFeatured("polymatech", {
      basicEps: "2.40",
      basicEpsCurrency: "INR",
      peRatio: "15.2",
      netIncome: "95.5 Cr",
      netIncomeCurrency: "INR",
      revenue: "716.6 Cr",
      revenueCurrency: "INR",
      sharesFloat: "39.84 Cr",
      sharesFloatCurrency: "shares",
      beta: "1.18",
      bookValue: "22.33",
      debtToEquity: "0.06",
      faceValue: "2",
    }),
    companyProfile: {
      about:
        "Polymatech Electronics Limited (PEL), as per its credit ratings, is engaged in the business of manufacturing and supplying keypads for various mobile brands...",
      aboutExtended:
        " The company was incorporated in 2007 and has its registered office located in Oragadam, Tamil Nadu.",
      sector: "Semiconductors",
      industry: "Semiconductor Components & Electronics Manufacturing",
      ceo: "Sikayanaidu Manickam",
      website: "polymatech.in",
      isin: "INE0OLN01029",
      pan: "AAECP2981Q",
      address:
        "Plot OZ-13, SIPCOT Hi-Tech SEZ, Oragadam, Kancheepuram, Tamil Nadu - 602105",
      rta: "Company Secretarial Department",
    },
    series1M: [
      31.2, 31.8, 31.5, 32.2, 31.9, 32.6, 32.3, 33.0, 32.7, 33.4, 33.1, 33.8,
      33.5, 34.2, 33.9, 34.6, 34.3, 35.0, 34.7, 35.4, 35.1, 35.8, 35.5, 36.2,
      36.0, 36.6, 36.0, 36.5,
    ],
  },
  {
    ...featuredBase("zepto"),
    cin: "U46909KA2025PTC196718",
    boardOfDirectors: [
      { name: "Kaivalya Vohra", role: "Director" },
      { name: "Nikhil Kumar Mittal", role: "Director" },
      { name: "Panduranga Acharya", role: "Additional Director" },
    ],
    technicalRating: {
      label: "Hold",
      score: 46,
      color: "#D97706",
    },
    analystRating: {
      label: "Hold",
      score: 45,
      color: "#D97706",
    },
    stats: statsFromFeatured("zepto", {
      basicEps: "-0.08",
      basicEpsCurrency: "INR",
      peRatio: "0",
      netIncome: "-0.01 Cr",
      netIncomeCurrency: "INR",
      revenue: "0.00 Cr",
      revenueCurrency: "INR",
      sharesFloat: "0.10 Cr",
      sharesFloatCurrency: "shares",
      beta: "1.32",
      bookValue: "9.92",
      debtToEquity: "0.00",
      faceValue: "10",
    }),
    companyProfile: {
      about:
        "Zepto Commerce Private Limited (ZCPL), as per its annual filings, is engaged in the business of wholesale distribution of all types of consumer products and has yet to commence its business operations...",
      aboutExtended:
        " It was incorporated in 2025 and has its registered office located in Bangalore, Karnataka.",
      sector: "Quick Commerce",
      industry: "Consumer Products Distribution",
      ceo: "Kaivalya Vohra",
      website: "www.zeptonow.com",
      isin: "INE143401029",
      pan: "AACCZ5401H",
      address:
        "First Floor, 773, Sarjapur Main Road, Kaikondarahalli, Bellandur, Bangalore South, Karnataka - 560103",
      rta: "Company Secretarial Department",
    },
    series1M: [
      31.0, 30.5, 30.8, 30.1, 30.4, 29.7, 30.0, 29.3, 29.6, 28.9, 29.2, 28.5,
      28.8, 28.1, 28.4, 27.7, 28.0, 27.3, 27.6, 27.0, 27.3, 26.8, 27.1, 26.6,
      26.9, 27.5, 26.5,
    ],
  },
];

export function findStockById(rawId: string): StockDetail | undefined {
  const normalized = rawId.trim().toLowerCase();
  return stocksCatalog.find(
    (s) => s.id === normalized || s.ticker.toLowerCase() === normalized
  );
}

export function getStockById(rawId: string): StockDetail {
  const normalized = rawId.trim().toLowerCase();
  const found = findStockById(rawId);

  if (found) return found;

  const upper = rawId.trim().toUpperCase();
  return {
    ...stocksCatalog[0],
    id: normalized,
    ticker: upper,
    name: `${upper} INDIA LIMITED`,
    logoBg: "#2563EB",
    logoText: upper.slice(0, 4),
    logoType: "initial",
    initial: upper.charAt(0) || "I",
  };
}

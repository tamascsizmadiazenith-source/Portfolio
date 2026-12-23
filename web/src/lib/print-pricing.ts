// Single source of truth for print prices (EUR), used by the order menu and by checkout.
export type PrintMedia = "Paper" | "Canvas";
export type PrintFormat = "horizontal" | "vertical" | "panorama";

export type SizeOption = {
  label: string;
  price: number;
};

type PriceList = Record<string, number>;

// Keys are width x height; vertical prints use the same entries rotated.
const standardPrices: Record<PrintMedia, PriceList> = {
  Paper: {
    "50x40": 200,
    "60x40": 240,
    "60x45": 250,
    "75x50": 280,
    "80x60": 350,
    "90x60": 420,
  },
  Canvas: {
    "50x40": 180,
    "60x40": 220,
    "60x45": 230,
    "75x50": 260,
    "80x60": 330,
    "90x60": 400,
  },
};

const panoramaPrices: Record<PrintMedia, PriceList> = {
  Paper: {
    "60x30": 200,
    "65x24": 200,
    "81x30": 300,
    "90x30": 380,
    "108x40": 480,
    "120x40": 580,
  },
  Canvas: {
    "60x30": 180,
    "65x24": 180,
    "81x30": 280,
    "90x30": 360,
    "108x40": 460,
    "120x40": 560,
  },
};

// Offered only for 16:9 photos.
const widePrices: Record<PrintMedia, PriceList> = {
  Paper: { "80x45": 430 },
  Canvas: { "80x45": 410 },
};

export function isWideRatio(width: number, height: number) {
  return Math.abs(Math.max(width, height) / Math.min(width, height) - 16 / 9) < 0.05;
}

function toLabel(width: string, height: string) {
  return `${width} x ${height} cm`;
}

export function getSizeOptions(media: PrintMedia, format: PrintFormat, isWide = false): SizeOption[] {
  const base = format === "panorama" ? panoramaPrices[media] : standardPrices[media];
  const prices = isWide ? { ...widePrices[media], ...base } : base;

  return Object.entries(prices).map(([size, price]) => {
    const [width, height] = size.split("x");
    return { label: format === "vertical" ? toLabel(height, width) : toLabel(width, height), price };
  });
}

export function getUnitPrice(media: string, sizeLabel: string): number | undefined {
  if (media !== "Paper" && media !== "Canvas") return undefined;

  const formats: PrintFormat[] = ["horizontal", "vertical", "panorama"];
  for (const format of formats) {
    const option = getSizeOptions(media, format, true).find((entry) => entry.label === sizeLabel);
    if (option) return option.price;
  }
  return undefined;
}

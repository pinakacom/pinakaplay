/**
 * Open-source photos from Pexels (free to use under the Pexels licence, no attribution required).
 * Served from the Pexels CDN. Each entry is a Pexels photo ID; the photo page is https://www.pexels.com/photo/<id>/
 */
export type Photo = { id: number; alt: string };

export const IMG = {
  teamStanding: { id: 7581127, alt: "A business team talking in a bright modern office" },
  teamMeeting: { id: 7580644, alt: "Colleagues discussing documents in a meeting room" },
  teamDesk: { id: 7693692, alt: "A team reviewing printed plans at a desk" },
  leader: { id: 7581111, alt: "A confident young professional with colleagues behind him" },
  officeFloor: { id: 6804612, alt: "Engineers working at computers in an open office" },
  devTeam: { id: 6804068, alt: "Software developers working side by side" },
  code: { id: 9553905, alt: "Code on a developer's monitor" },
  servers: { id: 17489151, alt: "Server racks in a data centre" },
  serverAisle: { id: 4508751, alt: "An aisle of server cabinets" },
  shopkeeper: { id: 26861411, alt: "A shopkeeper in a well-stocked Indian store" },
  grocery: { id: 4177709, alt: "A shopper picking products from supermarket shelves" },
  market: { id: 40004835, alt: "A busy Indian market with shoppers" },
  cafeCounter: { id: 39784928, alt: "A warmly lit coffee shop counter" },
  kitchen: { id: 27685507, alt: "Chefs preparing food in a restaurant kitchen" },
  packing: { id: 7679686, alt: "A small business owner packing online orders" },
  warehouse: { id: 4487383, alt: "Workers walking through a warehouse with stacked boxes" },
  mobilePay: { id: 6205512, alt: "A customer paying with a phone at a counter" },
  checkout: { id: 4173320, alt: "A shopper at a supermarket self-checkout" },
  creator: { id: 8360497, alt: "A creator filming a product video on a phone" },
  ringLight: { id: 12673799, alt: "A content creator recording with a ring light" },
  cameraShoot: { id: 18880006, alt: "A camera set up for a product photo shoot" },
  calculator: { id: 7688524, alt: "Hands using a calculator over invoices" },
  financeDocs: { id: 7793118, alt: "Financial reports and a laptop on a desk" },
  laptopWork: { id: 6893890, alt: "Working on a laptop at a clean desk" },
  factory: { id: 31212954, alt: "A worker in a textile factory in India" },
  factoryFloor: { id: 31091544, alt: "A worker on a busy manufacturing floor" },
} satisfies Record<string, Photo>;

export type ImgKey = keyof typeof IMG;

export function px(key: ImgKey, w = 1200) {
  const { id } = IMG[key];
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

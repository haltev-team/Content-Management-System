import { Partner } from "@/types";

export const partners: Partner[] = [
  { id: "p-1", name: "Tokopedia", logo_url: "/images/partners/tokopedia.svg", website_url: "https://tokopedia.com", sort_order: 1, is_active: true },
  { id: "p-2", name: "Gojek", logo_url: "/images/partners/gojek.svg", website_url: "https://gojek.com", sort_order: 2, is_active: true },
  { id: "p-3", name: "Shopee", logo_url: "/images/partners/shopee.svg", website_url: "https://shopee.co.id", sort_order: 3, is_active: true },
  { id: "p-4", name: "Traveloka", logo_url: "/images/partners/traveloka.svg", website_url: "https://traveloka.com", sort_order: 4, is_active: true },
  { id: "p-5", name: "Bank BCA", logo_url: "/images/partners/bca.svg", website_url: "https://bca.co.id", sort_order: 5, is_active: true },
  { id: "p-6", name: "Telkom Indonesia", logo_url: "/images/partners/telkom.svg", website_url: "https://telkom.co.id", sort_order: 6, is_active: true },
  { id: "p-7", name: "Pertamina", logo_url: "/images/partners/pertamina.svg", website_url: "https://pertamina.com", sort_order: 7, is_active: true },
  { id: "p-8", name: "Grab", logo_url: "/images/partners/grab.svg", website_url: "https://grab.com", sort_order: 8, is_active: true },
  { id: "p-9", name: "Bukalapak", logo_url: "/images/partners/bukalapak.svg", website_url: "https://bukalapak.com", sort_order: 9, is_active: true },
  { id: "p-10", name: "OVO", logo_url: "/images/partners/ovo.svg", website_url: "https://ovo.id", sort_order: 10, is_active: true },
  { id: "p-11", name: "Dana", logo_url: "/images/partners/dana.svg", website_url: "https://dana.id", sort_order: 11, is_active: true },
  { id: "p-12", name: "Blibli", logo_url: "/images/partners/blibli.svg", website_url: "https://blibli.com", sort_order: 12, is_active: true },
];

export function getActivePartners(): Partner[] {
  return partners
    .filter((p) => p.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

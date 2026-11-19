export const BUSINESS = {
  name: 'Sagar Digital Lab',
  tagline: 'Digital & Government Services',
  area: 'Tumkur, Karnataka',
  address: 'Shantala Bangles Road, 1st Cross, Upparahalli, Tumkur – 572102',
  phone: '6361649220',
  whatsapp: '916361649220',
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 2:00 PM' },
  ],
  established: 2015,
} as const;

export const WHATSAPP_DEFAULT = `Hello Sagar Digital Lab, I would like to enquire about a service.`;

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:+91${BUSINESS.phone}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS.address,
  )}`;
}

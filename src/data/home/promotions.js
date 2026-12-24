/**
 * Promotional content for the Home page carousel.
 *
 * The shape deliberately mirrors what a Firestore document would hold, so
 * the same data can later come from Firebase through a hook without any
 * change to the carousel UI. Icons are referenced by a string key (resolved
 * inside PromoCarousel) because functions cannot be stored in a database.
 *
 * Only list things that are genuinely true and available. Do not add
 * offers, discounts, statistics or announcements unless they are real.
 *
 * @typedef {object} Promotion
 * @property {string} id                 Stable unique id.
 * @property {"feature"|"announcement"|"offer"|"campaign"} category
 * @property {string} title
 * @property {string} description
 * @property {string} iconKey            Key understood by PromoCarousel (compare, records, passport).
 * @property {"sky"|"lime"|"amber"|"violet"|"emerald"} tone
 * @property {{ label: string, signedOutLabel?: string, to: string, requiresAuth?: boolean }} cta
 *   `to` must be an existing in-app route. When `requiresAuth` is true and
 *   the visitor is signed out, the label becomes `signedOutLabel`; the route
 *   itself is protected, so the sign-in flow returns them to it afterwards.
 * @property {boolean} published         Unpublished items are never shown.
 * @property {string|null} startsAt      ISO date/time, or null for "from now".
 * @property {string|null} endsAt        ISO date/time, or null for "no end".
 * @property {number} order              Lower numbers appear first.
 */

export const CATEGORY_LABELS = {
  feature: "Feature",
  announcement: "Announcement",
  offer: "Offer",
  campaign: "Campaign",
};

/** @type {Promotion[]} */
export const PROMOTIONS = [
  {
    id: "compare-medicines",
    category: "feature",
    title: "Compare medicines side by side",
    description:
      "Add up to four medicines to a comparison list and review them together before you decide.",
    iconKey: "compare",
    tone: "lime",
    cta: {
      label: "Compare medicines",
      signedOutLabel: "Sign in to try it",
      to: "/compare",
      requiresAuth: true,
    },
    published: true,
    startsAt: null,
    endsAt: null,
    order: 1,
  },
  {
    id: "records-and-reminders",
    category: "feature",
    title: "Keep records, appointments and reminders together",
    description:
      "Store medical records, record appointments and set medicine reminders for yourself and your family members.",
    iconKey: "records",
    tone: "sky",
    cta: {
      label: "Open medical records",
      signedOutLabel: "Sign in to try it",
      to: "/medical-records",
      requiresAuth: true,
    },
    published: true,
    startsAt: null,
    endsAt: null,
    order: 2,
  },
  {
    id: "health-passport",
    category: "feature",
    title: "A Health Passport for each family member",
    description:
      "Generate and print a summary of key health details for yourself or a family member.",
    iconKey: "passport",
    tone: "emerald",
    cta: {
      label: "Open Health Passport",
      signedOutLabel: "Sign in to try it",
      to: "/passport",
      requiresAuth: true,
    },
    published: true,
    startsAt: null,
    endsAt: null,
    order: 3,
  },
];

/**
 * Promotions that are published and inside their date window, in display
 * order. Pure: pass `now` explicitly when testing.
 * @param {Date} [now]
 * @param {Promotion[]} [items]
 * @returns {Promotion[]}
 */
export function getActivePromotions(now = new Date(), items = PROMOTIONS) {
  const time = now.getTime();

  return items
    .filter((item) => {
      if (!item.published) return false;
      if (item.startsAt && new Date(item.startsAt).getTime() > time) {
        return false;
      }
      if (item.endsAt && new Date(item.endsAt).getTime() < time) return false;
      return true;
    })
    .sort((a, b) => a.order - b.order);
}

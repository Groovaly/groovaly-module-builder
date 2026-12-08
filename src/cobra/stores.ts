/**
 * Partner stores using the seller page. Each store gets its own URL, logo,
 * password and order form; prices, finishes and delivery rules are shared
 * (src/cobra/config.ts).
 *
 * To add a store: add an entry below, a folder with an index.html (copy
 * cobra/index.html) and a main.tsx entry (copy src/stores/sons-et-images-dhier.tsx),
 * then add the page to vite.config.ts and vite.config.js.
 *
 * Passwords are never stored in clear. To change one, run:
 *   npm run cobra:password -- "new password"
 * and paste the printed hash in passwordSha256. Changing it logs out every
 * device of that store. This is a gate, not real security: the page is a
 * static site and its prices are the public ones.
 */

export type StoreConfig = {
  /** Used for the saved login on the device. */
  id: string;
  name: string;
  /** Logo shown in the header, next to Groovaly (path under public/). */
  logoPath: string;
  /** Logo height in the header, in px, tuned so both logos look the same size. */
  logoHeight: number;
  passwordSha256: string;
  /**
   * Formspree endpoint: each order is emailed to Groovaly and kept in the
   * Formspree dashboard. Ideally one form per store.
   */
  formEndpoint: string;
  /** Prefix of order references, e.g. CB-261106-AB12. */
  referencePrefix: string;
  /**
   * For a store run by one person: their first name. The page then has no
   * "seller" field and this name is sent with every order.
   */
  contactName?: string;
};

export const PASSWORD_SALT = 'groovaly-cobra-v1:';

export const COBRA: StoreConfig = {
  id: 'cobra',
  name: 'Cobra',
  logoPath: '/brand/Logo_Cobra.png',
  logoHeight: 25.9,
  passwordSha256: '92c54b43c2415e1ea3341e692ecc101dc6f64a79ed28484297b156ecd2ecf399',
  formEndpoint: 'https://formspree.io/f/xkjjedjk',
  referencePrefix: 'CB',
};

export const SONS_ET_IMAGES_DHIER: StoreConfig = {
  id: 'sons-et-images-dhier',
  name: "Sons & Images d'Hier",
  logoPath: '/brand/Logo_Sons_et_Images_dHier.png',
  logoHeight: 44,
  passwordSha256: 'fba0ea977bc1612d4b53bf37b80f195634f81adfcd6be33f9d6556d54fcdff17',
  // Same form as Cobra until a dedicated Formspree form is created.
  formEndpoint: 'https://formspree.io/f/xkjjedjk',
  referencePrefix: 'SI',
  contactName: 'Antoine',
};

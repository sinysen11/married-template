/**
 * Type definitions for the wedding configuration.
 * Every piece of wedding-specific content flows from `src/config/wedding.ts`
 * through these types, so the template can be reused for any couple.
 */

/** Keys of the icons available to schedule items (mapped in ScheduleSection). */
export type ScheduleIconKey =
  | "procession"
  | "offering"
  | "speech"
  | "blessing"
  | "haircut"
  | "ring"
  | "tying"
  | "reception"
  | "sparkle";

export interface Parent {
  /** e.g. "លោក សុខ សំណាង" */
  name: string;
}

export interface Person {
  /** Small Khmer label shown above the name, e.g. "កូនប្រុសនាម" */
  label: string;
  /** Name in Khmer script */
  name: string;
  /** Romanised name, used for decorative script lettering */
  nameLatin: string;
  /** Parents listed under the name (traditional on Khmer invitations) */
  parents?: Parent[];
}

export interface ScheduleItem {
  /** Display time in Khmer, e.g. "ម៉ោង ០៥:០០ ព្រឹក" */
  time: string;
  /** Ceremony name in Khmer */
  title: string;
  /** Optional short description */
  description?: string;
  icon: ScheduleIconKey;
}

export interface Photo {
  src: string;
  alt: string;
  /** Intrinsic size; used for layout and aspect ratio */
  width: number;
  height: number;
  /** Optional caption shown in the lightbox */
  caption?: string;
}

export interface Venue {
  /** e.g. "សណ្ឋាគារ" or "ភោជនីយដ្ឋាន" */
  type: string;
  name: string;
  address: string;
  /** Link opened by the "view on map" button */
  mapsUrl: string;
  /** URL used for the embedded map iframe */
  mapsEmbedUrl: string;
}

export interface Contact {
  /** e.g. "ខាងកូនប្រុស" */
  label: string;
  name: string;
  phone: string;
}

export interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export interface WeddingConfig {
  meta: {
    title: string;
    description: string;
    /** BCP-47 language tag for the <html> element */
    lang: string;
  };
  /** Display order of the couple in the hero section */
  couple: {
    order: ["bride", "groom"] | ["groom", "bride"];
    bride: Person;
    groom: Person;
    /** Joined display name, e.g. "លីនតា & ជីអូ" */
    displayName: string;
    displayNameLatin: string;
  };
  opening: {
    /** Small text above the envelope */
    greeting: string;
    /** Label for the open button */
    openButton: string;
    /** Label for the button on the invitation card */
    enterButton: string;
    /** Text shown before the guest's name on the envelope */
    guestPrefix: string;
    /** Used when no `?to=` query parameter is present */
    defaultGuest: string;
  };
  hero: {
    title: string;
    invitation: string;
    couplePhoto: Photo;
  };
  date: {
    title: string;
    subtitle: string;
    /** ISO 8601 date-time with timezone offset; drives the countdown */
    iso: string;
    /** IANA time zone of the venue, used for date formatting */
    timeZone: string;
    /** Duration of the reception in hours, used for calendar events */
    durationHours: number;
    displayGregorian: string;
    displayKhmer: string;
    displayTime: string;
    countdownLabels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    /** Use Khmer numerals (០១២…) in the countdown */
    khmerNumerals: boolean;
    arrivedMessage: string;
    addToCalendarLabel: string;
  };
  schedule: {
    title: string;
    subtitle: string;
    items: ScheduleItem[];
  };
  venue: Venue & {
    title: string;
    subtitle: string;
    addressLabel: string;
    mapButton: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    photos: Photo[];
  };
  wishes: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    successMessage: string;
    emptyMessage: string;
    samples: Wish[];
  };
  closing: {
    thanks: string;
    regards: string;
    contactTitle: string;
  };
  contacts: Contact[];
  /** Labels for the floating section navigation */
  nav: {
    home: string;
    date: string;
    schedule: string;
    venue: string;
    gallery: string;
    wishes: string;
  };
}

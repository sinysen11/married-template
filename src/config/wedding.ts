import type { WeddingConfig } from "@/types/wedding";

/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION
 *  Change the values below (and replace the images in
 *  /public/images) to reuse this invitation for another wedding.
 *  No component contains wedding-specific content.
 * ─────────────────────────────────────────────────────────────
 */
export const wedding: WeddingConfig = {
  meta: {
    title: "លីនតា & ជីអូ — សិរីសួស្តីអាពាហ៍ពិពាហ៍",
    description:
      "សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការរបស់ វ៉ា លីនតា & ជីអូ នៅថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧",
    lang: "km",
  },

  couple: {
    order: ["bride", "groom"],
    bride: {
      label: "កូនស្រីនាម",
      name: "វ៉ា លីនតា",
      nameLatin: "Va Linda",
      parents: [{ name: "លោក ចាន់ សុវណ្ណ" }, { name: "លោកស្រី ម៉ៅ សុខលី" }],
    },
    groom: {
      label: "កូនប្រុសនាម",
      name: "ជីអូ",
      nameLatin: "Chio",
      parents: [{ name: "លោក សុខ សំណាង" }, { name: "លោកស្រី កែវ ចិន្តា" }],
    },
    displayName: "លីនតា & ជីអូ",
    displayNameLatin: "Linda & Chio",
  },

  opening: {
    greeting: "សូមគោរពអញ្ជើញ",
    openButton: "បើកធៀបអញ្ជើញ",
    enterButton: "ចូលទស្សនាធៀប",
    guestPrefix: "ជូនចំពោះ",
    // Personalise per guest with a link such as: https://your-site.com/?to=លោក សុខា
    defaultGuest: "ភ្ញៀវកិត្តិយស",
  },

  hero: {
    title: "សិរីសួស្តីអាពាហ៍ពិពាហ៍",
    invitation:
      "យើងខ្ញុំមានកិត្តិយស និងសេចក្តីសោមនស្សរីករាយ\nសូមគោរពអញ្ជើញ លោក លោកស្រី អ្នកនាងកញ្ញា\nចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស\nក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។",
    couplePhoto: {
      src: "/images/couple.svg",
      alt: "រូបថតគូស្វាមីភរិយា វ៉ា លីនតា និង ជីអូ",
      width: 800,
      height: 1000,
    },
  },

  date: {
    title: "ថ្ងៃមង្គលការរបស់យើងខ្ញុំ",
    subtitle: "Save the Date",
    iso: "2027-02-20T17:00:00+07:00",
    timeZone: "Asia/Phnom_Penh",
    durationHours: 5,
    displayGregorian: "Saturday, 20 February 2027",
    displayKhmer:
      "ថ្ងៃសៅរ៍ ១៤កើត ខែផល្គុន ឆ្នាំមមែ អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០",
    displayTime: "5:00 PM",
    countdownLabels: {
      days: "ថ្ងៃ",
      hours: "ម៉ោង",
      minutes: "នាទី",
      seconds: "វិនាទី",
    },
    khmerNumerals: true,
    arrivedMessage: "ថ្ងៃដ៏មានសិរីមង្គលបានមកដល់ហើយ",
    addToCalendarLabel: "រក្សាទុកក្នុងប្រតិទិន",
  },

  schedule: {
    title: "កម្មវិធីពិធីមង្គលការ",
    subtitle: "Wedding Ceremonies",
    items: [
      {
        time: "ម៉ោង ០៥:០០ ព្រឹក",
        title: "ពិធីហែជំនូន",
        description: "ក្បួនហែជំនូនរបស់ខាងកូនប្រុស ឆ្ពោះទៅកាន់គេហដ្ឋានខាងកូនស្រី",
        icon: "procession",
      },
      {
        time: "ម៉ោង ០៦:០០ ព្រឹក",
        title: "ពិធីសែនក្រុងពាលី",
        description: "បូជាសុំសេចក្តីសុខសាន្ត និងសិរីមង្គលពីម្ចាស់ទឹកដី",
        icon: "offering",
      },
      {
        time: "ម៉ោង ០៧:០០ ព្រឹក",
        title: "ពិធីចៅមហានិយាយជើងការ",
        description: "ចៅមហាទាំងសងខាងសន្ទនាតាមប្រពៃណី ដើម្បីភ្ជាប់ចំណងមេត្រី",
        icon: "speech",
      },
      {
        time: "ម៉ោង ០៨:០០ ព្រឹក",
        title: "ពិធីសូត្រមន្ត",
        description: "ព្រះសង្ឃចម្រើនព្រះបរិត្ត ប្រសិទ្ធិពរជ័យដល់គូស្វាមីភរិយា",
        icon: "blessing",
      },
      {
        time: "ម៉ោង ០៩:០០ ព្រឹក",
        title: "ពិធីកាត់សក់បង្កក់សិរី",
        description: "ជម្រះនូវអ្វីៗដែលមិនល្អ ដើម្បីចាប់ផ្តើមជីវិតថ្មីប្រកបដោយសិរីមង្គល",
        icon: "haircut",
      },
      {
        time: "ម៉ោង ១០:០០ ព្រឹក",
        title: "ពិធីសែនព្រេន និងពិធីបំពាក់ចិញ្ចៀន",
        description: "គោរពដូនតា និងបំពាក់ចិញ្ចៀនជាសក្ខីភាពនៃក្តីស្រឡាញ់",
        icon: "ring",
      },
      {
        time: "ម៉ោង ១១:០០ ព្រឹក",
        title: "ពិធីសំពះផ្ទឹម និងចងដៃ",
        description: "ញាតិមិត្តចងដៃជូនពរ ឱ្យគូស្វាមីភរិយាថ្មីរស់នៅជាមួយគ្នាជារៀងរហូត",
        icon: "tying",
      },
      {
        time: "ម៉ោង ១៧:០០ ល្ងាច",
        title: "ពិធីទទួលភ្ញៀវពិសាភោជនាហារ",
        description: "សូមគោរពអញ្ជើញភ្ញៀវកិត្តិយសទាំងអស់ ពិសាភោជនាហារ និងអបអរសាទរ",
        icon: "reception",
      },
    ],
  },

  venue: {
    title: "ទីតាំងប្រារព្ធពិធីមង្គលការ",
    subtitle: "Wedding Venue",
    type: "សណ្ឋាគារ",
    name: "រតនា ភ្នំពេញ",
    addressLabel: "អាសយដ្ឋាន៖",
    address: "មហាវិថីព្រះមុនីវង្ស សង្កាត់បឹងរាំង ខណ្ឌដូនពេញ រាជធានីភ្នំពេញ",
    mapButton: "មើលទីតាំងលើផែនទី",
    mapsUrl: "https://maps.google.com/?q=Phnom+Penh,+Cambodia",
    mapsEmbedUrl: "https://www.google.com/maps?q=Phnom+Penh,+Cambodia&z=14&output=embed",
  },

  gallery: {
    title: "អនុស្សាវរីយ៍របស់យើង",
    subtitle: "Our Moments",
    photos: [
      { src: "/images/gallery/01.svg", alt: "រូបថតគូស្នេហ៍", caption: "រូបថតគូស្នេហ៍", width: 800, height: 1067 },
      { src: "/images/gallery/02.svg", alt: "រូបថតមុនមង្គលការ", caption: "រូបថតមុនមង្គលការ", width: 800, height: 600 },
      { src: "/images/gallery/03.svg", alt: "សម្លៀកបំពាក់ប្រពៃណីខ្មែរ", caption: "សម្លៀកបំពាក់ប្រពៃណីខ្មែរ", width: 800, height: 1000 },
      { src: "/images/gallery/04.svg", alt: "អនុស្សាវរីយ៍ស្នេហា", caption: "អនុស្សាវរីយ៍ស្នេហា", width: 800, height: 800 },
      { src: "/images/gallery/05.svg", alt: "រូបថតមុនមង្គលការនៅប្រាសាទ", caption: "ក្បែរប្រាសាទបុរាណ", width: 800, height: 1200 },
      { src: "/images/gallery/06.svg", alt: "រូបថតគូស្នេហ៍ពេលថ្ងៃលិច", caption: "ពេលថ្ងៃលិច", width: 800, height: 600 },
      { src: "/images/gallery/07.svg", alt: "សម្លៀកបំពាក់ប្រពៃណីខ្មែរពណ៌មាស", caption: "ភួងផ្កាឈូក", width: 800, height: 1000 },
      { src: "/images/gallery/08.svg", alt: "អនុស្សាវរីយ៍ស្នេហា", caption: "ស្នាមញញឹម", width: 800, height: 1067 },
      { src: "/images/gallery/09.svg", alt: "រូបថតគូស្នេហ៍", caption: "ជារៀងរហូត", width: 800, height: 800 },
    ],
  },

  wishes: {
    title: "ពាក្យជូនពរ",
    subtitle: "Wedding Wishes",
    nameLabel: "ឈ្មោះរបស់លោកអ្នក",
    namePlaceholder: "បញ្ចូលឈ្មោះ",
    messageLabel: "ពាក្យជូនពរ",
    messagePlaceholder: "សរសេរពាក្យជូនពរដល់គូស្វាមីភរិយាថ្មី...",
    submitButton: "ផ្ញើពាក្យជូនពរ",
    successMessage: "សូមអរគុណចំពោះពាក្យជូនពរដ៏ពីរោះ!",
    emptyMessage: "មិនទាន់មានពាក្យជូនពរនៅឡើយទេ",
    samples: [
      {
        id: "sample-1",
        name: "ដារ៉ា",
        message:
          "សូមជូនពរឱ្យគូស្វាមីភរិយាថ្មី មានសុភមង្គល ស្រឡាញ់គ្នាអស់មួយជីវិត និងមានសុភមង្គលក្នុងគ្រួសារ។",
        createdAt: "2026-12-01T09:00:00+07:00",
      },
      {
        id: "sample-2",
        name: "សុខគា",
        message:
          "សូមឱ្យប្អូនទាំងពីរ ជួបតែសេចក្តីសុខ ចម្រុងចម្រើន និងរីករាយជាមួយគ្នាជារៀងរហូត។",
        createdAt: "2026-12-02T10:30:00+07:00",
      },
      {
        id: "sample-3",
        name: "វណ្ណា & ស្រីនីត",
        message:
          "អបអរសាទរថ្ងៃដ៏មានសិរីមង្គល! សូមឱ្យក្តីស្រឡាញ់របស់អ្នកទាំងពីរ រឹងមាំដូចថ្ងៃនេះជានិច្ច។",
        createdAt: "2026-12-03T18:15:00+07:00",
      },
    ],
  },

  closing: {
    thanks: "សូមអរគុណចំពោះវត្តមានដ៏មានតម្លៃរបស់លោកអ្នក",
    regards: "ដោយក្តីគោរព និងស្រឡាញ់",
    contactTitle: "ព័ត៌មានទំនាក់ទំនង",
  },

  contacts: [
    { label: "ខាងកូនប្រុស", name: "ជីអូ", phone: "+855 12 345 678" },
    { label: "ខាងកូនស្រី", name: "វ៉ា លីនតា", phone: "+855 98 765 432" },
  ],

  nav: {
    home: "ទំព័រដើម",
    date: "កាលបរិច្ឆេទ",
    schedule: "កម្មវិធី",
    venue: "ទីតាំង",
    gallery: "វិចិត្រសាល",
    wishes: "ជូនពរ",
  },
};

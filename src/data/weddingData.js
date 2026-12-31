/**
 * Central content file for Sopheak & SierLik Wedding E-Invitation.
 * Review items marked with TODO before deploying live.
 */
export const weddingData = {
  theme: {
    primaryBlue: "#B3C7F9",
    lightTint: "#EEF3FE",
    midnightNavy: "#1E2E4F",
    champagneGold: "#C9A96E",
    pearlWhite: "#FAFBFD",
  },

  couple: {
    groom: {
      nameKh: "ឃឹម សុភ័ក្ត្រ",
      shortKh: "សុភ័ក្ត្រ",
      nameEn: "Sopheak",
      fullNameEn: "Khim Sopheak",
      fatherKh: "លោក ឃឹម ខេន",
      motherKh: "លោកស្រី ដុស ផាន",
      fatherEn: "Mr. Khim Khen",
      motherEn: "Mrs. Dos Phan",
    },
    bride: {
      nameKh: "តាន់ សៀលិ",
      shortKh: "សៀលិ",
      nameEn: "SierLik",
      fullNameEn: "Tann SierLik",
      fatherKh: "លោក តាន់ គង់",
      motherKh: "លោកស្រី ផៃ វួយ",
      // TODO: Verify preferred English spelling of Bride's parents
      fatherEn: "Mr. Tan Kong",
      motherEn: "Mrs. Phay Vouy",
    },
  },

  event: {
    isoStart: "2027-01-18T17:30:00+07:00",
    dateShort: "18-01-2027",
    dayKh: "ចន្ទ",
    dayEn: "Monday",
    dateNumKh: "១៨",
    dateNumEn: "18",
    monthKh: "មករា",
    monthEn: "January",
    yearKh: "២០២៧",
    yearEn: "2027",
    timeKh: "ម៉ោង ៥:៣០ ល្ងាច",
    timeEn: "5:30 PM",
    lunarKh: "ថ្ងៃចន្ទ ១១កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០",
  },

  venue: {
    nameKh: "វិមានជ័យ អៀងអាយ",
    addressKh: "ភូមិ៣ សង្កាត់ស្មាច់មានជ័យ ក្រុងខេមរភូមិន្ទ ខេត្តកោះកុង",
    nameEn: "Vimeanchey Eang Oay",
    addressEn: "Village 3, Sangkat Smach Meanchey, Khemarak Phoumin City, Koh Kong Province",
    googleMapsUrl: "https://maps.app.goo.gl/e7zjnf2cHHSEWGfa6",
    sketchMapImage: "./images/sketch-map.webp",
  },

  contacts: [
    { labelKh: "ទំនាក់ទំនង ១", labelEn: "Contact 1", display: "096 55 77 200", tel: "+855965577200" },
    { labelKh: "ទំនាក់ទំនង ២", labelEn: "Contact 2", display: "097 66 55 166", tel: "+855976655166" },
    { labelKh: "ទំនាក់ទំនង ៣", labelEn: "Contact 3", display: "016 25 27 28", tel: "+85516252728" },
  ],

  formalInvite: {
    headerKh: "មានកិត្តិយសសូមគោរពអញ្ជើញ",
    headerEn: "Cordially Request the Honor of Your Presence",
    bodyKh:
      "ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និង ប្រិយមិត្ត អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសដើម្បីប្រសិទ្ធពរជ័យសិរីមង្គល ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ ។",
    bodyEn:
      "On the auspicious occasion of the wedding celebration of our children. Your presence and warm blessings will make our special day truly memorable.",
    receptionKh:
      "កម្មវិធីពិសាភោជនាហារប្រព្រឹត្តទៅនៅ ថ្ងៃចន្ទ ១១កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ពុទ្ធសករាជ ២៥៧០ ត្រូវនឹង ថ្ងៃទី១៨ ខែមករា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:៣០ ល្ងាច នៅ វិមានជ័យ អៀងអាយ ស្ថិតនៅ ភូមិ៣ សង្កាត់ស្មាច់មានជ័យ ក្រុងខេមរភូមិន្ទ ខេត្តកោះកុង ដោយមេត្រីភាព។",
    receptionEn:
      "Wedding Dinner Reception will be held on Monday, January 18, 2027 at 5:30 PM at Vimeanchey Eang Oay, Village 3, Sangkat Smach Meanchey, Khemarak Phoumin City, Koh Kong Province.",
  },

  programme: [
    {
      dayKey: "day1",
      titleKh: "កម្មវិធីទី១ : ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
      titleEn: "Day 1: Sunday, January 17, 2027",
      items: [
        {
          timeKh: "ម៉ោង ០២:០០ រសៀល",
          timeEn: "2:00 PM",
          titleKh: "ពិធីសែនក្រុងពាលី",
          titleEn: "Krong Pali Ceremony",
        },
        {
          timeKh: "ម៉ោង ០៣:០០ រសៀល",
          timeEn: "3:00 PM",
          titleKh: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត",
          titleEn: "Monks' Blessing Ceremony",
        },
        {
          timeKh: "ម៉ោង ០៧:០០ ល្ងាច",
          timeEn: "7:00 PM",
          titleKh: "ពិធីជុំពេលា និង ខាន់ស្លា ព្រមទាំងអញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច",
          titleEn: "Evening Gathering & Dinner",
        },
      ],
    },
    {
      dayKey: "day2",
      titleKh: "កម្មវិធីទី២ : ថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧",
      titleEn: "Day 2: Monday, January 18, 2027",
      items: [
        {
          timeKh: "ម៉ោង ០៦:៣០ ព្រឹក",
          timeEn: "6:30 AM",
          titleKh: "ជួបជុំភ្ញៀវកិត្តិយសដើម្បីរៀបចំហែជំនួន នៅវិមានជ័យ អៀងអាយ",
          titleEn: "Gathering of Honored Guests at Vimeanchey Eang Oay",
        },
        {
          timeKh: "ម៉ោង ០៧:០០ ព្រឹក",
          timeEn: "7:00 AM",
          titleKh: "ពិធីហែជំនួនកំណត់ចូលរោងជ័យ",
          titleEn: "Groom's Procession (Hae Chamnoun)",
        },
        {
          timeKh: "ម៉ោង ០៧:៣០ ព្រឹក",
          timeEn: "7:30 AM",
          titleKh: "ពិធីច្រៀងរៀបរាប់ផ្លែឈើ និង និយាយជើងការ",
          titleEn: "Traditional Fruit Presentation & Blessing",
        },
        {
          timeKh: "ម៉ោង ០៨:៣០ ព្រឹក",
          timeEn: "8:30 AM",
          titleKh: "ពិធីបំពាក់ចិញ្ចៀន",
          titleEn: "Ring Exchange Ceremony",
        },
        {
          timeKh: "ម៉ោង ០៩:០០ ព្រឹក",
          timeEn: "9:00 AM",
          titleKh: "ពិធីសែនកុងម៉ា",
          titleEn: "Ancestral Homage Ceremony",
        },
        {
          timeKh: "ម៉ោង ១០:០០ ព្រឹក",
          timeEn: "10:00 AM",
          titleKh: "ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស កូនស្រី",
          titleEn: "Hair Cutting Ceremony",
        },
        {
          timeKh: "ម៉ោង ១១:០០ ព្រឹក",
          timeEn: "11:00 AM",
          titleKh: "ពិធីសំពះផ្ទឹម បង្វិលពពិល និង គួចចំណងដៃ",
          titleEn: "Knot Tying & Popil Candle Blessing Ceremony",
        },
        {
          timeKh: "ម៉ោង ១២:០០ ថ្ងៃត្រង់",
          timeEn: "12:00 PM",
          titleKh: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់",
          titleEn: "Luncheon for Honored Guests",
        },
        {
          timeKh: "ម៉ោង ០៥:៣០ ល្ងាច",
          timeEn: "5:30 PM",
          titleKh: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ នៅវិមានជ័យ អៀងអាយ",
          titleEn: "Evening Wedding Reception Dinner",
        },
      ],
    },
  ],

  story: {
    enabled: false,
    milestones: [
      {
        year: "First Chapter",
        titleKh: "ការចាប់ផ្តើម",
        titleEn: "How We Met",
        textKh: "សូមបញ្ចូលដំណើររឿងស្នេហារបស់អ្នកនៅទីនេះ។",
        textEn: "Add a short note about how Sopheak and SierLik first met.",
      },
      {
        year: "2026",
        titleKh: "ការសន្យា",
        titleEn: "The Promise",
        textKh: "សូមបញ្ចូលអនុស្សាវរីយ៍ពិសេសរបស់អ្នកនៅទីនេះ។",
        textEn: "Add a favorite memory or engagement milestone here.",
      },
      {
        year: "2027",
        titleKh: "ថ្ងៃមង្គល",
        titleEn: "Forever Begins",
        textKh: "ថ្ងៃទី១៨ ខែមករា ឆ្នាំ២០២៧ នៅខេត្តកោះកុង។",
        textEn: "January 18, 2027 in Koh Kong Province.",
      },
    ],
  },

  media: {
    monogram: "./images/monogram.png",
    heroPhoto: "./images/hero.webp",
    bgmAudio: "./audio/bgm.mp3",
    gallery: [
      "./images/gallery-01.webp",
      "./images/gallery-02.webp",
      "./images/gallery-03.webp",
      "./images/gallery-04.webp",
      "./images/gallery-05.webp",
      "./images/gallery-06.webp",
      "./images/gallery-07.webp",
      "./images/gallery-08.webp",
      "./images/gallery-09.webp",
      "./images/gallery-10.webp",
    ],
  },

  rsvp: {
    enabled: true,
    scriptUrl:
      "https://script.google.com/macros/s/AKfycbyp1ATmgMFjRfBpLh8HpHZQWi68My5WqRqTKIVaompLBkuFWPWiRTpTRlAOvbSrfNYTHw/exec",
    titleKh: "តើអ្នកអាចចូលរួមបានទេ?",
    titleEn: "Will You Join Us?",
    subtitleKh: "សូមជម្រាបជូនការឆ្លើយតបរបស់លោកអ្នក ដើម្បីងាយស្រួលក្នុងការរៀបចំ។",
    subtitleEn: "Kindly RSVP so we can prepare a warm welcome for you.",
  },

  gift: {
    enabled: true,
    titleKh: "ចំណងដៃ",
    titleEn: "Wishes & Blessings",
    noteKh: "វត្តមានរបស់លោកអ្នកជាចំណងដៃ\nដ៏ពិសេសសម្រាប់យើងខ្ញុំ!",
    noteEn: "Your presence is the most special gift to us!",
    qrCodes: [
      { label: "SierlikSopheak", image: "./images/khqr-aba.png" },
    ],
  },

  thankYou: {
    titleKh: "សេចក្តីថ្លែងអំណរគុណ និងសូមអភ័យទោស",
    titleEn: "Thank You & Warm Apologies",
    bodyKh:
      "យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីរបស់យើងខ្ញុំ ។ សូមអភ័យទោស ដោយពុំបានជួបអញ្ជើញដោយផ្ទាល់ និងការសរសេរឈ្មោះរបស់ភ្ញៀវកិត្តិយសមិនបានត្រឹមត្រូវ ឬពុំបានសរសេរឈ្មោះ ។ សូមជូនពរ ឯកឧត្តម អ្នកឧកញ៉ា ឧកញ៉ា លោកជំទាវ និងភ្ញៀវកិត្តិយសទាំងអស់មានសុខភាពល្អ និងទទួលបានភាពជោគជ័យគ្រប់ភារកិច្ច ។ សូមអរគុណ!",
    bodyEn:
      "We deeply thank you for honoring us with your presence at our wedding celebration. Please accept our sincere apologies if we were unable to deliver your invitation in person or if there is any oversight in the spelling of your name. Wishing you good health, happiness, and success in all endeavors.",
  },
};

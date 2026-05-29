import bannerImg from './assets/baner.jpg';
import doctorImg from './assets/doctor.jpg';
import smileDesignImg from './assets/image.jpg';
export const dentistConfig = {
  practiceName: "Dr. Ghaeth Yassen",
  // ⚠️ No confirmed practice name for the West Lake Hills location.
  // May simply operate under his own name. Verify before sending.

  doctor: {
    name: "Dr. Ghaeth Yassen",
    credentials: "B.D.S., M.S.D., Ph.D.",
    bio: "Dr. Ghaeth Yassen is a Board-Certified Endodontist and Diplomate of the American Board of Endodontics - one of the most rigorous certifications in the specialty. He completed his endodontic residency at Case Western Reserve University and holds a Ph.D. in addition to his dental and specialist degrees. Dr. Yassen has authored over 50 peer-reviewed articles on root canal disinfection, dental trauma, and regenerative endodontics, published in journals including the Journal of Endodontics. He holds two patents related to root canal disinfection and serves as a reviewer for over 25 dental journals. Patients consistently describe his technique as precise, pain-free, and reassuring.",
    imagePath: doctorImg
    // ⚠️ No public photo found for this specific Austin location - check AAE directory or LinkedIn
  },

  logoPath: "",
  // ⚠️ No logo found - specialist practices often use name-only wordmarks

  contact: {
    phone: "(512) 328-6763",
    email: "",
    address: "3801 Bee Caves Rd, Suite C, West Lake Hills, TX 78746",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJ6btrL6tLW4YRTJNjYtNq7hM",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Dr.%20Ghaeth%20Yassen&query_place_id=ChIJ6btrL6tLW4YRTJNjYtNq7hM"
  },

  hours: [
    // ⚠️ HOURS NOT CONFIRMED for West Lake Hills location.
    // Birdeye shows "open until 4:00 PM" but no full week schedule found.
    // Do not fill this in until verified directly with the office.
    { day: "Hours" }
  ],

  colors: {
    primary: "#1A3A4A",      // Deep teal - professional, calm, West Austin feel
    secondary: "#ce9e46",    // Warm gold - approachable, not corporate
    accent: "#F5F8FA",
    background: "#FFFFFF",
    textMuted: "#64748B"
  },

  socialMedia: {
    facebook:  "",
    instagram: "",
    linkedin:  "",
    // ⚠️ No social media found for this practice - check manually
    twitter:   ""
  },

  hero: {
    headline: "Board-Certified Endodontist - Precision Root Canal Care in West Lake Hills",
    subheadline: "Dr. Ghaeth Yassen brings research-backed, board-certified expertise to every procedure. Referred patients and new cases welcome.",
    backgroundImage: bannerImg
    // NOTE: Hero framing is intentionally authority/credential-led, not warm/community.
    // This is a specialist. Patients arrive already in pain and already referred.
    // Trust in the doctor's credentials is what moves them - not "welcoming" copy.
  },

  smileDesign: {
    title: "Specialist-Level Care You Can Trust",
    description: "Dr. Yassen is a Diplomate of the American Board of Endodontics - a certification fewer than 3% of endodontists in the country hold. Combined with his Ph.D. research background and two patents in root canal disinfection, he brings a level of technical precision to every case that goes well beyond standard specialist care.",
    features: [
      "Diplomate - American Board of Endodontics (ABE)",
      "50+ published peer-reviewed articles on endodontic techniques",
      "Inventor - 2 patents in root canal disinfection technology"
    ],
    imagePath: smileDesignImg
  },

  amenities: {
    title: "Why Patients and Referring Dentists Choose Dr. Yassen",
    description: "Credentials that go beyond the standard - and patient experiences that reflect it.",
    items: [
      { name: "ABE Board Diplomate",               icon: "Award"        },
      { name: "Ph.D. in Endodontic Research",      icon: "Sparkles"     },
      { name: "2 Patents in Root Canal Science",   icon: "ShieldCheck"  },
      { name: "50+ Peer-Reviewed Publications",    icon: "UserCheck"    },
      { name: "AAE Member",                        icon: "Users"        },
      { name: "Accepting Referred Patients",       icon: "Calendar"     }
    ]
  },

  services: [
    {
      id: "s1",
      name: "Root Canal Treatment",
      description: "Precise removal of infected or inflamed pulp tissue - performed under magnification for accuracy. Most cases completed in a single visit.",
      icon: "HeartPulse"
    },
    {
      id: "s2",
      name: "Root Canal Retreatment",
      description: "When a previous root canal fails or reinfects, Dr. Yassen specializes in retreatment - including complex cases other providers decline.",
      icon: "Wrench"
    },
    {
      id: "s3",
      name: "Endodontic Surgery (Apicoectomy)",
      description: "Microsurgical removal of infected tissue at the root tip when retreatment alone is insufficient to save the tooth.",
      icon: "Activity"
      // ⚠️ Surgical endodontics confirmed via AAE profile and Endodontic Group bio - verify for this location
    },
    {
      id: "s4",
      name: "Dental Trauma Treatment",
      description: "Specialized management of traumatic dental injuries - a specific research focus of Dr. Yassen's with published work on the subject.",
      icon: "ShieldCheck"
    },
    {
      id: "s5",
      name: "Cracked Tooth Diagnosis",
      description: "Expert diagnosis of cracked teeth - one of the most challenging cases in dentistry, often misdiagnosed without specialist evaluation.",
      icon: "Stethoscope"
    },
    {
      id: "s6",
      name: "Regenerative Endodontics",
      description: "Biologically-based procedures to restore the vitality of immature teeth with damaged pulp - a research specialty area for Dr. Yassen.",
      icon: "Leaf"
    }
  ],

  reviews: [
    { 
      id: "r1",
      name: "Angela Montgomery",
      rating: 5,
      text: "Don’t go to any other Endodontist! If you are looking for quality care and an honest diagnosis, go see Dr. Yassen. Period. Call them now to schedule your appointment!",
      date: "5 years ago"
    },
    { 
      id: "r1",
      name: "DeLaina",
      rating: 5,
      text: "Dr. Yassen is awesome! He is the best  Endodontist in Austin! I recommend him if you need a root canal. He is highly skilled and will put you at ease. He treats you like family .Thank you Dr. Yassen!",
      date: "5 years ago"
    },
    { 
      id: "r1",
      name: "Stephanie S",
      rating: 5,
      text: "Dr. Yassen was amazing.  I was dreading having a root canal.  But, Dr. Yassen made me very comfortable and I had no pain at all!  The doctor and staff were all professional and personable.  I highly recommend Dr. Yassen if you are in need of an endodontist.",
      date: "5 years ago"
    }
  ],

};
const ABOUT_LONG =
  "At Le Plaisir d’enfant we believe that every child deserves the opportunity to learn, grow, explore, and develop. We provide a caring, joyful, and academically rich learning experience carefully designed to meet the needs of children at every age and stage. Our programs cover learners from Baby Class to Primary 6, with age-appropriate teaching methods that encourage curiosity, creativity, confidence, independence and love for learning.\n\nThrough interactive lessons, practical activities, play-based learning, and meaningful classroom experience, we help children develop a strong academic foundation while also supporting their emotional and social growth. We are committed to creating a safe, secure, friendly, and welcoming environment where every child feels valued, respected and encouraged to reach their full potential.\n\nBeyond academics, our learners participate in fun and engaging extracurricular activities that help them discover their talents, build teamwork skills, develop confidence and enjoy their school experience. We also believe that parents are essential partners in a child’s education. We maintain strong communication and collaboration with parents to ensure that every child receives the guidance, encouragement, and support they need to succeed.";

const PENDING = "[Content to be provided by the school]";

/** List items. The optional fields are filled when the item comes from the MIS (Website/CMS). */
export interface NoticeItem {
  title: string;
  date: string;
  time: string;
  short: string;
  text: string;
  image?: string;
}
export interface NewsEntry {
  title: string;
  text: string;
  image?: string;
}
export interface GalleryItem {
  title: string;
  date: string;
  text: string;
  photos?: string[];
}
export interface Person {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface ProgramPoint {
  title: string;
  text: string;
}
/** One program on the Academics page. `sections` is filled when the program comes from the MIS. */
export interface ProgramTab {
  tab: string;
  heading: string;
  intro: string;
  items: ProgramPoint[];
  sections?: { heading: string; items: ProgramPoint[] }[];
}

export const en = {
  nav: { home: "Home", about: "About", academics: "Academics", admissions: "Admissions", staff: "Staff", news: "News", gallery: "Gallery", contact: "Contact", menu: "Menu", admission: "Admission", fees: "Fee Structure" },
  common: { learnMore: "Learn More", viewDetails: "View Details", top: "Top", close: "Close", previous: "Previous", next: "Next", language: "Language", name: "Name", biography: "Biography", picture: "Picture", pending: PENDING },
  home: {
    welcome: "Welcome to",
    levels: ["Baby Care", "Nursery School", "Primary School"],
    explore: "Explore More",
    programs: [
      { title: "Baby Care", ages: "Ages 1-2", text: "Consistent daily rhythms that help little ones feel safe." },
      { title: "Nursery", ages: "Ages 3-5", text: "Early literacy and numerical skills taught through play." },
      { title: "Primary School", ages: "P1-P6", text: "Core subjects taught to the national curriculum standard." },
    ],
    aboutTitle: "About Us",
    aboutText:
      "At Le Plaisir d’enfant we believe that every child deserves the opportunity to learn, grow, explore, and develop. We provide a caring, joyful, and academically rich learning experience carefully designed to meet the needs of children at every age and stage. Our programs cover learners from Baby Class to Primary 6, with age-appropriate teaching methods that encourage curiosity, creativity, confidence, independence and love for learning.",
    stats: [
      { big: "500+", small: "Students", text: "Strong academics with discipline." },
      { big: "30+", small: "Staff", text: "Dedicated teachers for child development." },
      { big: "Quality", small: "Education", text: "With a supportive learning environment." },
    ],
    newsTitle: "Announcements/News",
  },
  footer: {
    tagline: "Nurturing every child’s potential through quality early childhood and primary education",
    quick: "Quick Links",
    aboutUs: "About Us",
    newsLink: "News/Announcements",
    stay: "Stay Connected",
    stayText: "The fastest way to reach us or catch the latest news",
    latest: "Latest News",
    whatsapp: "Chat on WhatsApp",
    touch: "Get In Touch",
    follow: "Follow Us",
    city: "Kigali, Rwanda",
    map: "Get a Map",
    hours: "Mon-Sat, 6:00AM-5:00PM",
    rights: "2026 Le Plaisir d’enfant. All rights reserved",
  },
  about: {
    title: "About Us",
    philosophy: "School Philosophy",
    philosophyText: ABOUT_LONG,
    history: "School History",
    historyText: PENDING,
    vision: "Our Vision",
    visionText: "To see our learners become a generation of minded leaders and innovators",
    mission: "Our Mission",
    missionText: "Shaping future leaders through faith, competence based teaching and excellence-wise endeavor",
    values: "Our Values",
    valuesText: "Excel At Any Cost",
    leadership: "Leadership",
    roles: ["School Admin", "School Director", "Academic Coordinator"],
    shortBio: "Short Biography",
  },
  academics: {
    title: "Academics/Programs",
    subtitle: "Quality Education For a Bright Future",
    programsHeading: "Programs and Activities",
    tabs: [
      {
        tab: "Baby Care",
        heading: "Baby Care [Ages 1-2]",
        intro: PENDING,
        items: [
          { title: "Gentle Routine and Care", text: "Consistent daily rhythms that help little ones feel safe" },
          { title: "Emotional Security and Sensory Play", text: "Hands-on sensory activities that build comfort and confidence" },
          { title: "Safe and Interactive Space To Play", text: "Supervised child-proofed areas made for exploring and child play" },
          { title: "Parent-Child Engagement", text: "Regular updates and activities that keep families involved with the kids." },
        ],
      },
      {
        tab: "Nursery",
        heading: "Nursery School [Ages 3-5]",
        intro: PENDING,
        items: [
          { title: "Foundation Phonics and Counting", text: "Early literacy and numeracy skills taught through play" },
          { title: "Structured Play and Early Literacy", text: "Guided activities that build focus and general reading and writing skills" },
          { title: "Art, Music and Storytelling", text: "Creative expression that nurtures imagination and language" },
          { title: "Personal Development Focus", text: "Building confidence, independence, social skills and self-discipline" },
        ],
      },
      {
        tab: "Primary",
        heading: "Primary School [Grades 1-6]",
        intro:
          "Our Primary Programs build a strong academic foundation whereby we have core subjects taught to the national curriculum standard with other subjects learned beyond the core classroom subjects.",
        items: [],
      },
    ] as ProgramTab[],
    core: "Core Subjects",
    coreList: ["Mathematics", "Science Elementary Technology (SET)", "Social Studies", "English", "Kinyarwanda"],
    nonCore: "Non-Core Subjects",
    nonCoreList: ["Information Communication Technology (ICT)", "Sports"],
    activities: "Co-Curricular Activities",
    activityList: ["Music", "Debates", "Hand Craft", "Coding and Robotics", "Cultural and Traditions"],
    approach: "Our Approach",
    approachText:
      "At Le Plaisir d’enfant, we believe that every child learns differently. Our approach focuses on creating a safe, supportive, and engaging environment where children can learn, grow, explore, and develop their abilities and talents. We encourage active participation, creativity, collaboration, and development of skills alongside academic learning.",
  },
  admissions: {
    title: "Admissions",
    subtitle: "Join Our School Community",
    steps: [
      { tab: "Admission Process", items: ["Complete Application Form", "Submit The Documents", "Review", "Decision", "Enrollment"] },
      { tab: "Requirements", items: ["Complete Application Form", "Level Applied For", "Parent/Guardian Contact Information", "Date Of Birth", "Required Supporting Documents"] },
      { tab: "Documents", items: ["Birth Certificate", "Previous School Report (If Any)", "Passport Photo", "Parent’s/Guardian’s Photocopy Of ID", "Other Approved Documents"] },
      { tab: "Dates", items: [] },
    ],
    dates: [
      { label: "Application Opens On", date: "23rd August 2026" },
      { label: "Application Closes On", date: "31st August 2026" },
      { label: "In-Hand Document Submission", date: "5th October 2026" },
      { label: "Enrollment Day", date: "21st October 2026" },
    ],
    start: "Start Your Application",
    tabs: { apply: "Admission", fees: "Fee Structure" },
    fees: {
      title: "Fee Structure 2026-2027",
      text: "School fees are paid per term. Registration and uniforms are paid once; insurance, ICT, books and supplies once a year.",
      download: "Download PDF",
      open: "Open Full Page",
      alt: "Payment structure 2026-2027 of École Le Plaisir d’enfant",
    },
    help: "Need Help?",
    contact: "Contact Us",
  },
  apply: {
    title: "Registration Form",
    hint: "Academic year 2026-2027 · Fields marked * are required",
    step: "Step",
    choose: "Choose…",
    none: "Leave empty if none",
    s1: "Student Information",
    childName: "Student’s Name",
    childNameHint: "First name followed by family name",
    gender: "Gender",
    female: "Female",
    male: "Male",
    dob: "Date of Birth",
    nationality: "Nationality",
    level: "Level / Class",
    babyCare: "Baby Care (Crèche)",
    nursery: "Nursery",
    disability: "Disability",
    s2: "Parent & Guardian Information",
    fatherName: "Father’s Name",
    fatherId: "Father’s ID No.",
    fatherPhone: "Father’s Phone",
    fatherEmail: "Father’s Email",
    motherName: "Mother’s Name",
    motherId: "Mother’s ID No.",
    motherPhone: "Mother’s Phone",
    motherEmail: "Mother’s Email",
    guardianName: "Guardian’s Name",
    guardianHint: "Only if the child lives with someone other than the parents",
    parentRequired: "Give the name and the phone number of at least one parent",
    emailInvalid: "Check the email address, or leave it empty",
    s3: "Place of Residence",
    province: "Province",
    provinces: ["Kigali City", "Northern", "Southern", "Eastern", "Western"],
    district: "District",
    sector: "Sector",
    cell: "Cell",
    village: "Village",
    s4: "Previous School",
    schoolName: "School Name",
    sdms: "SDMS Code",
    s5: "Health & Personality",
    personality: "Child’s personality",
    personalities: ["Shy", "Dynamic", "Sociable", "Slow", "Adapts quickly"],
    illness: "Chronic illness",
    diet: "Medical or religious diet",
    insurance: "Health insurance",
    s6: "Declaration",
    representative: "Legal Representative",
    father: "Father",
    mother: "Mother",
    guardian: "Guardian",
    repName: "Full Name of the Legal Representative",
    confirm: "I confirm that the information given above is accurate",
    prev: "Prev",
    next: "Next",
    submit: "Submit",
    sending: "Sending…",
    required: "Fill in the fields marked with *",
    fullName: "Write the student’s two names: first name and family name",
    confirmFirst: "Tick the confirmation box to submit",
    failed: "We could not send your form. Check your connection and try again, or contact the school.",
    doneTitle: "Registration Form Sent",
    doneText: "Your child’s registration form has been received and will be reviewed by our admission team. The school will contact you.",
    thanks: "Thank you for choosing École Le Plaisir d’enfant!",
    exit: "Exit",
  },
  staff: {
    title: "Staff",
    subtitle: "Meet Our Dedicated Staff",
    heading: "School Leadership",
    intro: "Our dedicated team of leaders work together to provide a supportive, safe and inspiring learning environment for every student",
    roles: ["School Admin", "School Director", "Academic Administrator", "Head Teacher"],
  },
  news: {
    title: "Announcements & News",
    subtitle: "Let’s Get Updated",
    notices: "Notices",
    news: "News",
    place: "École Le Plaisir d’enfant",
    noticeItems: [
      {
        title: "Reopening of New Academic Year",
        date: "25th October 2026",
        time: "At 8:00 am",
        short: "On this day, the reopening of the new academic year, parents are supposed to bring their kids who were admitted, along with all school materials asked.",
        text: "On this day, the reopening of the new academic year, parents are supposed to bring their kids who were admitted, along with all school materials asked. We are very excited to welcome all new and former students to Le Plaisir d’enfant for a new academic year filled with learning, growth, creativity and different opportunities.",
      },
      {
        title: "General Sport Day",
        date: "10th October 2026",
        time: "At 8:00 am",
        short: "On this day parents are asked to prepare their kids for a general sport day where every kid is supposed to wear the school’s sport clothes.",
        text: "On this day parents are asked to prepare their kids for a general sport day where every kid is supposed to wear the school’s sport clothes. All students are encouraged to participate, to learn teamwork and competition and also to have fun!",
      },
    ] as NoticeItem[],
    newsItems: [
      { title: "Winners Of Inter-School Debates", text: PENDING },
      { title: "Dining Hall Upgraded", text: PENDING },
    ] as NewsEntry[],
  },
  gallery: {
    title: "Events & Gallery",
    subtitle: "Moments that inspire",
    events: "Events",
    open: "Gallery",
    photos: "Photos",
    photo: "Photo",
    items: [
      {
        title: "Coding and Robotics Program",
        date: "July 13th 2026",
        text: "Our young learners took their first exciting step into coding and robotics! A fun learning experience, showcasing their creativity, problem solving abilities, teamwork and passion for technology. Through challenging tasks and innovative projects, participants demonstrated their ability to turn ideas into practical solutions.",
      },
      {
        title: "Chinese Children’s Day Competition",
        date: "June 26th 2026",
        text: "Our students took part in an exciting Chinese Children’s Day competition, where they ranked first. They showcased their talents, creativity, confidence, and enthusiasm. The event brought students together through a variety of enjoyable activities and friendly competitions, creating an atmosphere filled with excitement.",
      },
      {
        title: "Trip to Summer Palace, Kanzenze (Nyamata)",
        date: "July 26th 2025",
        text: "Students enjoyed a wonderful day out at Summer Palace, filled with laughter, relaxation, games, and quality time together. The trip provided a great opportunity for everyone to take a break from usual school routines. From exciting activities to shared moments and plenty of fun, the day was a memorable experience for everyone who took part.",
      },
    ] as GalleryItem[],
  },
  contact: {
    title: "Contact Us",
    subtitle: "Get In Touch With Our Staff",
    reach: "Reach Out To Us",
    reachText:
      "Have a question, need more information or would you like to learn about Le Plaisir d’enfant? We are here to help. Feel free to reach us by a phone call, email or by sending us a message through the contact form below.",
    mobile: "Mobile",
    mobileText: "Do not hesitate to call us at any moment on the phone number provided",
    email: "Email",
    emailText: "Send us an electronic message using the following email",
    location: "Location",
    locationText: "Come to visit us at our campus for a better trusted experience",
    visit: "Visit Us",
    enquiry: "Or Send Us an Enquiry",
    yourName: "Name, Ex: Jordan MBARAGA",
    subject: "Subject",
    message: "Write here...",
    send: "Send",
    sendHint: "Opens your email app with the message ready to send to the school.",
  },
};

export type Dictionary = typeof en;

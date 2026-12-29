export const site = {
  name: "Stanfield Comprehensive Academy",
  shortName: "Stanfield",
  motto: "Big Thinking Towards Greater Achievement",
  url: "https://stanfieldschool.com",
  address:
    "km 15, Stanfield Way, Okha II, Sapele Road bypass after BiU junction. Benin City, Edo State, Nigeria",
  addressShort: "km 15, Stanfield Way, Okha II, Benin City",
  phone: "07067740286",
  phoneHref: "tel:+2347067740286",
  email: "support@stanfieldschool.com",
  hours: "Mon – Fri (8am – 5pm)",
  schoolHours: "7:45 AM – 3:00 PM",
  mapQuery: "Stanfield Comprehensive Academy, Okha, Sapele Road, Benin City",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/Stanfield.school" },
    { label: "Instagram", href: "https://www.instagram.com/stanfieldschool" },
    { label: "TikTok", href: "https://www.tiktok.com/@stanfieldschool" },
  ],
  portals: [
    { label: "Student Portal", href: "https://portal.stanfieldschool.com" },
    { label: "Parent Portal", href: "https://portal.stanfieldschool.com" },
    { label: "Staff Portal", href: "https://portal.stanfieldschool.com" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Gallery", href: "/our-gallery" },
  { label: "Events", href: "/event" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const photo = (slug: string, size: "lg" | "sm" = "lg") =>
  `/images/photos/${slug}${size === "sm" ? "-sm" : ""}.webp`;

export const heroSlides = [
  {
    eyebrow: "Play-based learning",
    title: "Learning Through Fun Play Every Day",
    text: "Encourage children to participate in art, science, and physical activities for holistic development. This is the ideal way for young learners to engage.",
    image: "turf-play",
    alt: "Stanfield pupils playing with building blocks on the school turf",
    position: "50% 60%",
  },
  {
    eyebrow: "Science & discovery",
    title: "Let the Adventure of Learning Begin",
    text: "We create a friendly learning space where children can explore and grow freely. Let your child join in fun and enriching activities!",
    image: "lab-skeleton",
    alt: "Stanfield students in lab coats studying a skeleton model",
    position: "50% 35%",
  },
  {
    eyebrow: "Nursery & early years",
    title: "Nurturing Little Hearts and Minds",
    text: "At our kindergarten, we focus on creating a warm, supportive environment where children feel loved and encouraged.",
    image: "little-ones",
    alt: "Young Stanfield pupils in uniform outside the school",
    position: "40% 45%",
  },
  {
    eyebrow: "Our motto",
    title: "Big Thinking Towards Greater Achievement",
    text: "To produce world class leaders who will be reputed for proficiency and excellence in their various fields of endeavour.",
    image: "lab-coats",
    alt: "Stanfield secondary students in lab coats",
    position: "50% 30%",
  },
  {
    eyebrow: "Primary & secondary",
    title: "Trusted by Parents, Loved by Kids, Proven by Success!",
    text: "From toddlers to young learners, students of all ages are inspired to reach their full potential in a supportive and nurturing environment.",
    image: "computer-lab",
    alt: "Stanfield students working on laptops in the computer lab",
    position: "50% 40%",
  },
] as const;

export const highlights = [
  { title: "Full Day Sessions", text: "Engaging and enriching programs from morning to evening.", icon: "sun" },
  { title: "Online Access", text: "Stay connected with seamless online learning tools.", icon: "wifi" },
  { title: "Varied Classes", text: "Diverse classes to nurture every child's unique potential.", icon: "shapes" },
  { title: "Friendly Place", text: "A warm and welcoming environment for all children.", icon: "heart" },
] as const;

export const pillars = [
  "Personalized Learning",
  "Experienced Educators",
  "Creative Spaces",
  "Holistic Development",
  "Inclusive Community",
] as const;

export const care = [
  { title: "Learning & Fun", text: "Engaging activities that make learning enjoyable.", icon: "sparkles" },
  { title: "Healthy Meals", text: "Nutritious and delicious meals for growing minds.", icon: "apple" },
  { title: "Cute Environment", text: "A colorful, child-friendly space for learning.", icon: "palette" },
  { title: "Children Safety", text: "Ensuring a safe and secure environment for all.", icon: "shield" },
] as const;

export const stats: { value: number; suffix: string; label: string; note?: string; static?: boolean }[] = [
  { value: 100, suffix: "+", label: "Trained Educators" },
  { value: 3, suffix: "", label: "School Sections", note: "Nursery, Primary & Secondary" },
  { value: 2018, suffix: "", label: "Year Founded", static: true },
  { value: 100, suffix: "+", label: "Outdoor Activities" },
];

export const testimonials = [
  {
    name: "Olayiwola Williams",
    role: "Parent",
    quote:
      "The teachers are incredibly caring and dedicated, providing a nurturing environment. I love the creative activities they offer, which keep my child engaged and excited to learn every day.",
  },
  {
    name: "Jessica",
    role: "Parent",
    quote:
      "Both my kids have attended this school since they were each 6 months old through to kindergarten. Great facility with a clear value toward education, fun and safety.",
  },
  {
    name: "James Ben",
    role: "Parent",
    quote:
      "My daughter loves the playground and the various learning corners. It’s a safe and stimulating environment that encourages her to explore and make new friends.",
  },
  {
    name: "Angel Peter",
    role: "Alumna",
    quote:
      "Stanfield – More Than a School, It’s a Family! The bonds I formed, the lessons I learned, and the memories I made will stay with me forever. Stanfield truly prepared me for the journey ahead.",
  },
] as const;

export const testimonialsIntro =
  "Positive feedback serves as a motivator, reinforcing our commitment to excellence and encouraging us to strive for even greater achievements. It reminds us that we are making a difference in the lives of families and fosters a sense of community among parents, staff, and students. Constructive criticism, on the other hand, is invaluable as it points out specific areas for improvement, helping us refine our approaches and adapt to the evolving needs of our families.";

export const environment = {
  title: "Creating a Nurturing Space",
  text: "Our school is designed to provide a nurturing and stimulating learning environment for children. Each classroom is thoughtfully arranged to encourage exploration, creativity, and collaboration.",
  zones: [
    { name: "Creative Corner", image: "craft-time" },
    { name: "Science Station", image: "lab-lesson" },
    { name: "Technology Hub", image: "computer-lab" },
    { name: "Learning Pods", image: "classroom" },
    { name: "Reading Nook", image: "reading-together" },
    { name: "Memory Wall", image: "movie-day-readers" },
    { name: "Chill-Out Zone", image: "play-class" },
    { name: "Dress-Up Zone", image: "dress-up-1" },
  ],
} as const;

export const vision =
  "To Produce World Class Leaders Who Will Be Reputed For Proficiency And Excellence In Their Various Fields Of Endeavour.";
export const mission =
  "To Promote The Dignity Of Our Children By Providing The Best Standard Of Educational Services With Qualified Tutors And Seasoned Administrators.";

export const timeline = [
  { year: "2018", text: "Our preschool was founded with a vision to create a nurturing environment for early childhood." },
  { year: "2021", text: "By this year, we expanded our programs and facilities, welcoming more families into our community." },
  { year: "2023", text: "We expanded on school building and more facilities and secondary school was added." },
] as const;

export const programmes = [
  {
    title: "Creative Arts and Crafts",
    text: "Children express themselves through various art projects, using different materials.",
    image: "bead-craft",
  },
  {
    title: "Storytime and Literacy",
    text: "Engaging story sessions foster a love for reading and help develop language skills.",
    image: "first-letters",
  },
  {
    title: "Outdoor Play and Exploration",
    text: "Our outdoor activities encourage physical development and teamwork.",
    image: "turf-play",
  },
  {
    title: "Music and Movement",
    text: "Children participate in music and movement activities.",
    image: "joy",
  },
] as const;

export const teamText =
  "At our school, we pride ourselves on having a dedicated team of experienced educators. With a student-to-teacher ratio that ensures personalized attention, our passionate teachers create a nurturing environment for every child.";

export const generalFaqs = [
  {
    q: "What age groups does Stanfield Comprehensive Academy cater to?",
    a: "We welcome students of all ages, from toddlers to young learners, with programs tailored to their developmental needs.",
  },
  {
    q: "What curriculum does the school follow?",
    a: "We offer a Montessori-inspired curriculum complemented by British and Nigerian modern educational practices to ensure holistic development.",
  },
  {
    q: "Are meals provided at the school?",
    a: "No, but we encourage healthy and nutritious meals to support the physical and mental growth of our pupils/students.",
  },
  {
    q: "How does the school ensure the safety of the children?",
    a: "We prioritize safety through secure facilities, trained staff, and strict protocols to create a safe environment.",
  },
  {
    q: "How can I enroll my child at Stanfield Comprehensive Academy?",
    a: "You can begin the enrollment process by contacting our admin office or giving us a call.",
  },
  {
    q: "What makes Stanfield Comprehensive Academy unique?",
    a: "Our focus on nurturing individual potential, combined with a supportive environment and innovative teaching methods, sets us apart.",
  },
  {
    q: "Does the school offer extracurricular activities?",
    a: "Yes, we provide a variety of extracurricular activities, including arts, sports, and outdoor play, to enhance overall development.",
  },
  {
    q: "What are the school hours?",
    a: "Our school operates from 7:45 AM to 3:00 PM, with additional care options available for working parents.",
  },
  {
    q: "Are parents involved in the educational process?",
    a: "Absolutely! We encourage active parent involvement through regular communication, meetings, and events.",
  },
  {
    q: "Do you provide transportation for students?",
    a: "No, we encourage safe and reliable transportation services for pupils/students in designated areas.",
  },
] as const;

export const admissionFaqs = [
  {
    q: "How long does it take to process admission?",
    a: "All admissions are processed within a time frame that depends on each child's ability to pass their entrance examination.",
  },
  {
    q: "What exactly happens if a child fails the entrance examination?",
    a: "It depends on the child's ability. If he or she scores 40%, he/she might be given admission on a trial basis.",
  },
  {
    q: "Do I receive all materials needed for my child after payment?",
    a: "Yes, all materials are available during admission.",
  },
  {
    q: "Can I transfer my child from his/her previous school during the academic term?",
    a: "Yes, you can if admission is open at that particular period.",
  },
] as const;

export const dressCode = [
  { day: "Monday & Tuesday", wear: "School uniform with black shoes." },
  { day: "Wednesday", wear: "School polo and blue or black plain jeans with sneakers." },
  {
    day: "Thursday",
    wear: "Mufti day — pupils/students get to rock any decent outfit of their choice (a day where students attend school in casual clothing instead of school uniform).",
  },
  { day: "Friday", wear: "School sportswear and white sneakers." },
] as const;

export const dressCodeFaqs = [
  { q: "Can my child come to school with coloured hair?", a: "No, coloured hair is not allowed." },
] as const;

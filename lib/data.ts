export const aboutData = {
  descriptionIntro: "Saya adalah mahasiswa yang memiliki minat besar dalam pengembangan Frontend dan UI/UX Design. Saya terbiasa membangun tampilan website yang responsif, modern, dan user-friendly menggunakan React, Next.js, Laravel, dan teknologi web lainnya.",
  descriptionDetail: "Saya juga memiliki ketertarikan pada Data Analysis dan implementasi AI. Saat ini, saya fokus untuk terus belajar dan berkolaborasi dalam proyek-proyek inovatif.",
  coreFocus: ["Frontend Development", "UI/UX Design", "Machine Learning & AI"],

  // INI ADALAH BAGIAN YANG BIKIN ERROR TADI JIKA TIDAK ADA
  stats: [
    { value: "4+", label: "Projects Completed" },
    { value: "1K+", label: "Lines of Code" }
  ],

  resumeLink: "#"
};

// Pastikan data lama di bawah ini tetap ada agar tidak error di komponen lain (jika ada)
export const experiences = [
  {
    id: 1,
    role: "AI Development Apprentice (Scrum Master)",
    company: "Infinite Learning Indonesia",
    period: "Feb 2026 - Present",
    description: "Memimpin tim AI lintas fungsi sebagai Scrum Master dan mengembangkan sistem deteksi dini pra-diabetes menggunakan machine learning."
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "BigBox AI Indonesia",
    period: "Jan - Feb 2026",
    description: "Mengembangkan Team Member Dashboard menggunakan Next.js & TypeScript, serta mengintegrasikan sistem autentikasi dengan Supabase."
  },
  {
    id: 3,
    role: "IT Specialist and Development Internship",
    company: "DPRD DKI Jakarta",
    period: "July - Aug 2025",
    description: "Mendesain ulang aplikasi web 'Kepuasan DPRD' menggunakan HTML/CSS murni untuk meningkatkan konsistensi visual."
  }
];

export const projects = [
  {
    id: 1,
    title: "BigBox Project Management Dashboard",
    category: "Fullstack Web",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    description: "Dashboard manajemen proyek dengan fitur Role-Based Experience, Kanban Board, dan visualisasi data interaktif.",
    image: "/bigbox.jpg"
  },
  {
    id: 2,
    title: "Buyee E-Commerce",
    category: "Fullstack Web",
    tech: ["Laravel", "Socialite", "MySQL"],
    description: "Website e-commerce dengan fitur Seamless Authentication (Google), Shopping Cart, dan proses Checkout terintegrasi.",
    image: "/buyee.jpg"
  },
  {
    id: 3,
    title: "Sellora E-Commerce",
    category: "Fullstack Web",
    tech: ["Laravel", "MySQL"],
    description: "Platform e-commerce dengan Multi-User Dashboard untuk Admin dan Penjual, serta manajemen inventaris otomatis.",
    image: "/sellora.jpg"
  }
];

export const contactInfo = {
  email: "elizatalens16@gmail.com",
  phone: "+62 812 9312 3140",
  linkedin: "linkedin.com/in/elizasirait"
};
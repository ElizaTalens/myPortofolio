export const aboutData = {
  descriptionIntro: "A highly Motivated Informatics student with experience in AI development, data research, software engineering, dashboard development, agile project coordination, and data visualization.",
  descriptionDetail: "Skilled in developing machine learning models, building Python preprocessing pipelines, analyzing structured data, and translating user and business needs into functional digital solutions. Demonstrated experience in coordinating cross-functional teams as a Scrum Master.",
  coreFocus: ["AI Development", "Software Engineering", "Data Research"],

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
    role: "AI Development Program — Design Researcher & Scrum Master",
    company: "Infinite Learning Indonesia (MBKM)",
    period: "Feb 2026 - May 2026",
    location: "Remote",
    description: "Coordinated agile sprint execution, facilitated cross-functional collaboration, and conducted design research for an AI-based health technology project focused on pre-diabetes risk screening."
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "BigBox AI Indonesia",
    period: "Jan 2026 - Feb 2026",
    description: "Developed an internal dashboard using role-based access to monitor team progress and operational performance. Built reusable responsive components and supported dashboard data organization."
  },
  {
    id: 3,
    role: "IT Specialist and Development Internship",
    company: "DPRD DKI Jakarta",
    period: "Jul 2025 - Aug 2025",
    description: "Redesigned the 'Kepuasan DPRD' web application to improve visual consistency, user experience, and information accessibility. Enhanced page layout, navigation flow, and overall usability."
  }
];

export const projects = [
  {
    id: 4,
    title: "Glucare",
    category: "Health Tech & Fullstack",
    tech: ["Next.js", "React", "Tailwind CSS"],
    description: "Aplikasi pencatatan dan pemantauan metrik kesehatan (Health Log) dengan panduan personal untuk membantu mengelola risiko diabetes.",
    overview: "Glucare adalah aplikasi health-tech yang membantu pengguna melakukan deteksi awal dan pemantauan risiko prediabetes melalui pendekatan berbasis data dan AI. Project ini memiliki fitur AI Risk Screening yang menganalisis data kesehatan pengguna untuk memberikan estimasi tingkat risiko prediabetes, serta 90-Day Monitoring yang memungkinkan pengguna memantau perkembangan metrik kesehatan dan kebiasaan secara berkala. Dilengkapi dengan health log dan personal guidance, Glucare dirancang untuk memberikan pengalaman pemantauan kesehatan yang terstruktur, intuitif, dan mudah dipahami.",
    image: "/glucare.jpg",
    liveUrl: "https://glucare-chi.vercel.app"
  },
  {
    id: 6,
    title: "Mask Detection using YOLOv8",
    category: "AI & Computer Vision",
    tech: ["Python", "YOLOv8", "PyTorch", "OpenCV"],
    description: "Implementasi Machine Learning dan Computer Vision untuk mendeteksi apakah seseorang menggunakan masker atau tidak di dalam sebuah gambar.",
    overview: "Proyek Deteksi Pemakaian Masker merupakan implementasi Machine Learning dan Computer Vision menggunakan arsitektur YOLOv8 untuk mendeteksi penggunaan masker secara otomatis. Model ini dilatih dengan dataset terstruktur untuk mengklasifikasikan wajah ke dalam kategori penggunaan masker secara real-time. Proyek ini mencakup pipeline end-to-end mulai dari preprocessing data, pelatihan model (training), hingga pengujian (inference) menggunakan PyTorch dan OpenCV.",
    image: "/mask-detection.jpg",
    liveUrl: "https://github.com/ElizaTalens/mask-detection"
  },
  {
    id: 5,
    title: "Website Desa Jebed Utara",
    category: "Fullstack Web",
    tech: ["TypeScript", "JavaScript", "CSS"],
    description: "Website sistem informasi desa dengan fitur pelayanan publik terpadu, informasi potensi daerah, dan direktori UMKM.",
    overview: "Website Desa Jebed Utara merupakan platform digital yang dikembangkan untuk mendukung digitalisasi informasi dan pelayanan masyarakat Desa Jebed Utara. Website menyediakan berbagai informasi seperti profil desa, wilayah dusun, potensi desa, layanan masyarakat, serta informasi dan kegiatan desa. Saya berperan dalam perancangan dan pengembangan website, termasuk implementasi antarmuka, pengelolaan data, serta pengembangan dashboard admin untuk membantu perangkat desa mengelola dan memperbarui konten secara mandiri. Project ini dirancang dengan fokus pada usability, responsive design, dan kemudahan pengelolaan informasi.",
    image: "/jebed.jpg",
    liveUrl: "https://jebed-utara.vercel.app"
  },
  {
    id: 1,
    title: "BigBox Project Management Dashboard",
    category: "Fullstack Web",
    tech: ["TypeScript", "JavaScript", "CSS"],
    description: "Dashboard manajemen proyek dengan fitur Role-Based Experience, Kanban Board, dan visualisasi data interaktif.",
    overview: "Dashboard manajemen proyek berbasis web yang dirancang untuk membantu tim mengelola tugas dan memantau progres pekerjaan secara lebih terstruktur. Dashboard menyediakan fitur role-based experience untuk Project Manager dan Team Member, serta Kanban Board untuk membantu visualisasi dan pengelolaan status task. Saya berkontribusi dalam pengembangan sisi Team Member, termasuk implementasi antarmuka dan fitur pengelolaan task sesuai dengan role pengguna serta integrasi data dengan database.",
    image: "/bigbox.jpg",
    liveUrl: "https://bigbox-project.vercel.app/login"
  },
  {
    id: 2,
    title: "Buyee E-Commerce",
    category: "Fullstack Web",
    tech: ["Laravel", "PHP", "JS"],
    description: "Website e-commerce dengan fitur Seamless Authentication (Google), Shopping Cart, dan proses Checkout terintegrasi.",
    image: "/buyee.jpg",
    liveUrl: ""
  },
  {
    id: 3,
    title: "Sellora E-Commerce",
    category: "Fullstack Web",
    tech: ["Laravel", "PHP", "JS"],
    description: "Platform e-commerce dengan Multi-User Dashboard untuk Admin dan Penjual, serta manajemen inventaris otomatis.",
    image: "/sellora.jpg",
    liveUrl: ""
  }
];

export const contactInfo = {
  email: "elizatalens16@gmail.com",
  phone: "+62 812 9312 3140",
  linkedin: "linkedin.com/in/elizasirait"
};
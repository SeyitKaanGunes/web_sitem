// Site içeriğini buradan düzenleyebilirsin
export const siteConfig = {
  name: "Seyit Kaan Güneş",
  title: "Yapay Zeka ve Veri Mühendisi",
  email: "contact@seyitkaangunes.site",
  description: "Yapay zeka, makine öğrenmesi ve veri mühendisliği alanında teknoloji üretiyorum.",
  playStore: "Artificial Intelligent Solutions",
  social: {
    github: "https://github.com/SeyitKaanGunes",
    linkedin: "https://www.linkedin.com/in/seyit-kaan-g%C3%BCne%C5%9F-695423298/",
    twitter: null, // Twitter hesabın yoksa null bırak
  },
};

export const aboutMe = {
  intro: "Merhaba! Ben Seyit Kaan Güneş.",
  description: `Ankara Üniversitesi Yapay Zeka ve Veri Mühendisliği bölümü öğrencisiyim.

Makine öğrenmesi, derin öğrenme, bilgisayarlı görü ve açıklanabilir yapay zeka alanlarında çalışıyorum. Özellikle tıbbi görüntüleme, ensemble modeller ve RAG sistemleri üzerine projeler geliştiriyorum.

Ayrıca mobil uygulama geliştirme alanında Flutter ile Android uygulamaları yayınlıyorum.`,
  education: {
    university: "Ankara Üniversitesi",
    department: "Yapay Zeka ve Veri Mühendisliği",
    status: "Öğrenci",
  },
};

export const publications = [
  {
    id: 1,
    title: "Combination Ensemble and Explainable Deep Learning Framework for High-Accuracy Classification of Wild Edible Macrofungi",
    journal: "Biology (MDPI)",
    year: 2025,
    description: "24 farklı yenilebilir makrofungi türünün yüksek doğruluklu sınıflandırması için ensemble ve açıklanabilir derin öğrenme çerçevesi. EfficientNetB0, ResNet50 ve RegNetY modellerini birleştiren Combination Model %97.36 doğruluk elde etti.",
    doi: "10.3390/biology14121644",
    url: "https://www.mdpi.com/2079-7737/14/12/1644",
    tags: ["Deep Learning", "Ensemble Learning", "Explainable AI", "Computer Vision"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Bugün Ne Pişirsem?",
    description: "AI destekli yemek öneri uygulaması. Yapay zeka ile kullanıcılara kişiselleştirilmiş yemek tarifleri öneriyor.",
    tags: ["Flutter", "AI", "Riverpod", "Cloudflare Workers"],
    status: "in-progress",
    platform: "Android",
    playStore: "Artificial Intelligent Solutions",
  },
  {
    id: 2,
    title: "Tamirci Cebimde",
    description: "AI destekli ev tamir asistanı. Fotoğraf çekerek evdeki sorunları tespit edip çözüm önerileri sunan mobil uygulama.",
    tags: ["Flutter", "AI", "Computer Vision", "Cloudflare Workers"],
    status: "in-progress",
    platform: "Android",
    playStore: "Artificial Intelligent Solutions",
  },
  {
    id: 3,
    title: "Mantar Sınıflandırma Sistemi",
    description: "24 farklı yenilebilir mantar türünü %97.36 doğrulukla sınıflandıran ensemble derin öğrenme modeli. Grad-CAM ve LIME ile açıklanabilir AI desteği.",
    tags: ["PyTorch", "Deep Learning", "Explainable AI", "Ensemble"],
    github: "https://github.com/SeyitKaanGunes",
    status: "completed",
  },
  {
    id: 4,
    title: "LLM Collector - RAG Sistemi",
    description: "Büyük dil modelleri için RAG (Retrieval-Augmented Generation) tabanlı doküman yönetim sistemi.",
    tags: ["Python", "LLM", "RAG", "Qdrant"],
    github: "https://github.com/SeyitKaanGunes",
    status: "completed",
  },
  {
    id: 5,
    title: "Tıbbi Görüntü Analizi",
    description: "Derin öğrenme ile tümör sınıflandırma projesi. Tıbbi görüntülerin analizi ve hastalık tespiti.",
    tags: ["PyTorch", "Medical Imaging", "CNN", "Classification"],
    github: "https://github.com/SeyitKaanGunes",
    status: "completed",
  },
];

export const blogPosts = [
  // Blog yazılarını buradan ekleyebilirsin
  // Örnek format:
  // {
  //   id: 1,
  //   title: "Yazı Başlığı",
  //   excerpt: "Kısa özet...",
  //   content: `Markdown formatında içerik...`,
  //   date: "2025-01-19",
  //   tags: ["Yapay Zeka", "Deep Learning"],
  //   readTime: "5 dk",
  // },
];

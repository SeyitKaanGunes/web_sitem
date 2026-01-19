// Site içeriğini buradan düzenleyebilirsin
export const siteConfig = {
  name: "Seyit Kaan Güneş",
  title: "Yazılım Geliştirici",
  email: "contact@seyitkaangunes.site",
  description: "Yazılım geliştirme, mobil uygulamalar ve web teknolojileri üzerine çalışıyorum.",
  social: {
    github: "https://github.com/seyitkaangunes",
    linkedin: "https://linkedin.com/in/seyitkaangunes",
    twitter: "https://twitter.com/seyitkaangunes",
  },
};

export const aboutMe = {
  intro: "Merhaba! Ben Seyit Kaan Güneş.",
  description: `Yazılım geliştirme tutkusuyla projeler üretiyorum.
  React, React Native, Node.js ve Python gibi teknolojilerle çalışıyorum.
  Özellikle mobil uygulama geliştirme ve web teknolojileri alanlarında deneyim sahibiyim.`,
  skills: [
    "React / React Native",
    "JavaScript / TypeScript",
    "Node.js",
    "Python",
    "Tailwind CSS",
    "Git / GitHub",
  ],
};

export const projects = [
  {
    id: 1,
    title: "Proje Adı 1",
    description: "Bu projenin kısa açıklaması. Ne yaptığını ve hangi teknolojileri kullandığını anlat.",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/projects/project1.png",
    github: "https://github.com/seyitkaangunes/proje1",
    live: "https://proje1.seyitkaangunes.site",
    status: "completed", // completed, in-progress, planned
  },
  {
    id: 2,
    title: "Proje Adı 2",
    description: "Şu anda üzerinde çalıştığım proje. Geliştirilme aşamasında.",
    tags: ["React Native", "Firebase"],
    image: "/projects/project2.png",
    github: "https://github.com/seyitkaangunes/proje2",
    status: "in-progress",
  },
  {
    id: 3,
    title: "Planlanan Proje",
    description: "Yakında başlamayı planladığım proje fikri.",
    tags: ["Python", "Machine Learning"],
    status: "planned",
  },
];

export const blogPosts = [
  {
    id: 1,
    title: "İlk Blog Yazım",
    excerpt: "Bu yazıda şu konudan bahsedeceğim...",
    content: `
# İlk Blog Yazım

Bu yazıda şu konudan bahsedeceğim...

## Alt Başlık

İçerik buraya gelecek.
    `,
    date: "2024-01-15",
    tags: ["Genel", "Yazılım"],
    readTime: "5 dk",
  },
  {
    id: 2,
    title: "React ile Modern Web Geliştirme",
    excerpt: "React kullanarak nasıl modern web uygulamaları geliştirebileceğinizi anlatıyorum.",
    content: `
# React ile Modern Web Geliştirme

React, kullanıcı arayüzleri oluşturmak için kullanılan popüler bir JavaScript kütüphanesidir.

## Neden React?

- Component tabanlı mimari
- Virtual DOM ile yüksek performans
- Geniş ekosistem
    `,
    date: "2024-01-20",
    tags: ["React", "Web"],
    readTime: "8 dk",
  },
];

// Muhsin Zaky Ramadhan - Portfolio interactions
document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) yearElement.textContent = new Date().getFullYear();
  const navbar = document.querySelector('.navbar');
  const updateNavbar = () => navbar?.classList.toggle('scrolled', window.scrollY > 30);
  updateNavbar(); window.addEventListener('scroll', updateNavbar, { passive: true });

  const navCollapseElement = document.getElementById('navbarContent');
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => link.addEventListener('click', () => {
    if (window.innerWidth < 992 && navCollapseElement?.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(navCollapseElement).hide();
  }));

  // AOS scroll reveal
  if (window.AOS) AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 65, disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches });

  // Typing animation
  const typingElement = document.getElementById('typingText');
  if (typingElement && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const phrases = ['Mahasiswa Sistem Informasi', 'Web Developer', 'UI Enthusiast', 'Tech Learner'];
    let phraseIndex = 0, charIndex = phrases[0].length, deleting = false;
    const type = () => {
      const phrase = phrases[phraseIndex]; typingElement.textContent = phrase.slice(0, charIndex);
      let delay = deleting ? 45 : 85;
      if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1450; }
      else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 350; }
      else charIndex += deleting ? -1 : 1;
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 1200);
  }

  // Detail modal for each portfolio project
  const projects = [
    {title:'Aplikasi Donasi Sederhana',category:'Flutter · SQLite',type:'Proyek perkuliahan',description:'Merancang aplikasi sederhana untuk mencatat donasi. Fokus pembelajaran meliputi autentikasi pengguna, penyimpanan lokal SQLite, pengelolaan data donasi, dan tampilan ringkasan.',tools:['Flutter','Dart','SQLite','sqflite']},
    {title:'Edukasi Keamanan Data Pribadi',category:'Edukasi · Keamanan Data',type:'Proyek PkM',description:'Kegiatan pengabdian kepada masyarakat yang membahas pentingnya menjaga data pribadi, mengenali ancaman siber, serta menerapkan kebiasaan digital yang aman bagi pelajar.',tools:['Literasi digital','Keamanan informasi','Presentasi']},
    {title:'Analisis Integrasi ERP',category:'Analisis Sistem · Proses Bisnis',type:'Tugas kuliah',description:'Mempelajari bagaimana sistem ERP mengintegrasikan proses bisnis dan data antarbagian agar alur informasi lebih konsisten dan terkoordinasi.',tools:['ERP','Analisis proses bisnis','Dokumentasi']},
    {title:'Business Intelligence & Data Warehouse',category:'SQL · Data Warehouse',type:'Tugas kuliah',description:'Membahas perbedaan OLTP dan OLAP, konsep data warehouse, serta peran Business Intelligence dalam menyajikan informasi untuk mendukung pengambilan keputusan.',tools:['SQL','OLTP','OLAP','Data Warehouse']},
    {title:'Makalah Audit Keamanan Sistem',category:'Audit · Keamanan Sistem',type:'Tugas kuliah',description:'Menyusun kajian audit keamanan sistem informasi dengan memperhatikan risiko, kontrol akses, serta rekomendasi perbaikan berdasarkan kasus yang dipelajari.',tools:['Audit TI','Keamanan sistem informasi','Kontrol akses']},
    {title:'Perancangan Model Sistem',category:'ERD · BPMN · Analisis',type:'Tugas kuliah',description:'Membuat model untuk menggambarkan struktur data dan alur proses bisnis agar kebutuhan sistem lebih mudah dipahami sebelum tahap implementasi.',tools:['ERD','BPMN','UML','Analisis sistem']}
  ];
  const modalElement = document.getElementById('projectModal');
  const projectModal = modalElement && window.bootstrap ? new bootstrap.Modal(modalElement) : null;
  const openProject = card => {
    const project = projects[Number(card.dataset.projectIndex)]; if (!project || !projectModal) return;
    document.getElementById('projectModalTitle').textContent = project.title;
    document.getElementById('projectModalCategory').textContent = project.category;
    document.getElementById('projectModalDescription').textContent = project.description;
    document.getElementById('projectModalType').textContent = project.type;
    const tags = document.getElementById('projectModalTools');
    tags.replaceChildren(...project.tools.map(tool => { const span = document.createElement('span'); span.textContent = tool; return span; }));
    projectModal.show();
  };
  document.querySelectorAll('.project-clickable').forEach(card => {
    card.addEventListener('click', event => { if (event.target.closest('a')) event.preventDefault(); openProject(card); });
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(card); } });
  });

  // Contact form uses mailto (no backend/server)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault(); if (!contactForm.reportValidity()) return;
    const recipient = 'emailkamu@example.com'; // GANTI DENGAN EMAIL AKTIF
    const name = document.getElementById('senderName').value.trim();
    const senderEmail = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    const emailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const emailBody = encodeURIComponent(`Nama: ${name}\nEmail pengirim: ${senderEmail}\n\nPesan:\n${message}`);
    window.location.href = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
  });
});

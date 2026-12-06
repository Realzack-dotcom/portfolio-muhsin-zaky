// Muhsin Zaky Ramadhan - Portfolio interactions

document.addEventListener('DOMContentLoaded', () => {
  // Tahun otomatis pada footer
  const yearElement = document.getElementById('currentYear');
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Efek navbar ketika halaman digulir
  const navbar = document.querySelector('.navbar');
  const updateNavbar = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  // Tutup menu mobile setelah salah satu tautan navigasi dipilih
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapseElement = document.getElementById('navbarContent');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navCollapseElement.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapseElement).hide();
      }
    });
  });

  // Form kontak: susun email lalu buka aplikasi email pengguna.
  // Ganti alamat tujuan di bawah dengan email aktif milik pemilik portofolio.
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const recipient = 'emailkamu@example.com'; // GANTI DENGAN EMAIL AKTIF
      const name = document.getElementById('senderName').value.trim();
      const senderEmail = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const emailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const emailBody = encodeURIComponent(
        `Nama: ${name}\nEmail pengirim: ${senderEmail}\n\nPesan:\n${message}`
      );

      window.location.href = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
    });
  }
});

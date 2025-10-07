document.addEventListener('DOMContentLoaded', function() {
  // Clock functionality
  function updateClock() {
    const now = new Date();
    const hari = now.toLocaleDateString('id-ID', { weekday: 'long' });
    const tanggal = now.getDate();
    const bulan = now.toLocaleDateString('id-ID', { month: 'long' });
    const tahun = now.getFullYear();
    const jam = now.getHours().toString().padStart(2, '0');
    const menit = now.getMinutes().toString().padStart(2, '0');
    const detik = now.getSeconds().toString().padStart(2, '0');

    const tanggalEl = document.getElementById('tanggal');
    const jamEl = document.getElementById('jam');

    if (tanggalEl) tanggalEl.textContent = `${hari}, ${tanggal} ${bulan} ${tahun}`;
    if (jamEl) jamEl.textContent = `${jam}:${menit}:${detik}`;
  }

  setInterval(updateClock, 1000);
  updateClock();

  // Data
  const data = {
    0: { seragam: "Libur", jadwal: "Tidak ada jadwal", piket: "Tidak ada piket", status: "Hari libur" },
    1: { seragam: "OSIS", jadwal: "INF, B.IND, DPK, KKA, IPAS", piket: "Yahya, Azmi, Novi, Sofia, Nanda, Nunik, Reni", status: "Hari aktif" },
    2: { seragam: "Identitas", jadwal: "SI, PPKN, IPAS, B.ING, BK, DPK", piket: "Auladi, Arka, Raa, Fitri, Mutia. Keysa, Zahra", status: "Hari aktif" },
    3: { seragam: "Batik", jadwal: "B.IND, B.ING, INF, IPAS, SB", piket: "Gibran, Bayu, Selva, Yumna, chika, Tasya, Olifia", status: "Hari aktif" },
    4: { seragam: "OSIS", jadwal: "DPK, MTK, PJOK, BJ, MTK", piket: "Feriza, Galih, Alya, Aini, Cata, Muza, Cipta", status: "Hari aktif" },
    5: { seragam: "Pramuka", jadwal: "PABP, DPK", piket: "Fais, Latifa, Ayuk, Fitri, Lia, Felisa", status: "Hari aktif" },
    6: { seragam: "Libur", jadwal: "Tidak ada jadwal", piket: "Tidak ada piket", status: "Hari libur" }
  };

  const hariIni = new Date().getDay();
  const info = data[hariIni] || { seragam: "-", jadwal: "-", piket: "-", status: "-" };

  const seragamInfo = document.getElementById("seragam-info");
  const jadwalInfo = document.getElementById("jadwal-info");
  const piketInfo = document.getElementById("piket-info");
  const statusInfo = document.getElementById("status-info");

  if (seragamInfo) seragamInfo.textContent = info.seragam;
  if (jadwalInfo) jadwalInfo.textContent = info.jadwal;
  if (piketInfo) piketInfo.textContent = info.piket;
  if (statusInfo) statusInfo.textContent = info.status;

  // Tab navigation
  document.querySelectorAll('.nav-tabs a').forEach(tab => {
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.nav-tabs a').forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Scroll to top
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Show/hide scroll
  window.addEventListener('scroll', function() {
    if (!scrollTopBtn) return;

    const scrollPosition = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercentage = (scrollPosition / documentHeight) * 100;

    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) progressBar.style.width = `${scrollPercentage}%`;

    if (scrollPosition > 300) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }

    const days = document.querySelectorAll('.schedule-day');
    let currentDay = '';

    days.forEach(day => {
      const rect = day.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom >= 150) currentDay = day.id;
    });

    document.querySelectorAll('.nav-tabs a').forEach(tab => {
      tab.classList.remove('active');
      if (tab.getAttribute('href') === `#${currentDay}`) tab.classList.add('active');
    });
  });

  // Highlight current time in schedule
  function highlightCurrentTime() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    document.querySelectorAll('table tr').forEach(row => {
      const timeCell = row.cells[1];
      if (timeCell && timeCell.textContent.includes('-')) {
        const [start, end] = timeCell.textContent.split('-');
        const [startHour, startMinute] = start.split(':').map(Number);
        const [endHour, endMinute] = end.split(':').map(Number);

        const startTime = startHour * 60 + startMinute;
        const endTime = endHour * 60 + endMinute;

        if (currentTime >= startTime && currentTime <= endTime) {
          row.classList.add('current-time');
        } else {
          row.classList.remove('current-time');
        }
      }
    });
  }

  setInterval(highlightCurrentTime, 60000);
  highlightCurrentTime();

  // Highlight current day
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const todayName = dayNames[hariIni];
  const todayElement = document.getElementById(todayName);
  if (todayElement) todayElement.classList.add('current-day');
});

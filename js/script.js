// Greeting dinamis di Hero Section
document.addEventListener('DOMContentLoaded', () => {
  const welcomeText = document.getElementById('welcome-text');
  let name = prompt("Masukkan nama Anda:", "Guest");
  if (name && name.trim() !== "") {
    welcomeText.textContent = `Hi ${name}, Welcome to FR Records`;
  }
});

// Validasi & Tampilkan Data Form
const form = document.getElementById('contact-form');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const birthdate = document.getElementById('birthdate').value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const message = document.getElementById('message-text').value.trim();

  // Validasi manual
  if (!name || !birthdate || !gender || !message) {
    alert("⚠ Harap isi semua field sebelum submit.");
    return;
  }

  const currentTime = new Date().toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short"
  });

  // Menampilkan hasil form
  resultDiv.innerHTML = `
    <h3>📩 Data Pesan Anda</h3>
    <p><strong>Waktu:</strong> ${currentTime}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  // Reset form setelah submit
  form.reset();
});

// Portfolio animation on scroll
document.addEventListener("DOMContentLoaded", function() {
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    portfolioItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;

      if (itemTop < triggerBottom) {
        item.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // initial check
});

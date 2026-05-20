document.addEventListener("DOMContentLoaded", () => {
  // 1. Loading Screen (Hilang otomatis setelah halaman dimuat)
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 1200); // Jeda sedikit agar animasi loading bar terlihat
  });

  // 2. Efek Scroll Navbar & Tombol Back to Top
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
      backToTop.classList.add("visible");
    } else {
      navbar.classList.remove("scrolled");
      backToTop.classList.remove("visible");
    }
  });

  // Fungsi klik tombol Back to Top
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 3. Hamburger Menu untuk Mobile
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Tutup menu mobile ketika salah satu tautan diklik
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  // 4. Animasi Fade-in saat elemen masuk ke layar (Intersection Observer)
  const fadeElements = document.querySelectorAll(".fade-in");
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15 // Elemen muncul saat 15% bagiannya masuk layar
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target); // Hentikan observasi setelah elemen muncul
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // 5. Filter & Pencarian Produk Real-time
  const searchInput = document.getElementById("searchInput");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const productCards = document.querySelectorAll(".product-card");
  const emptyState = document.getElementById("emptyState");

  let currentFilter = "all";
  let searchQuery = "";

  const updateProductVisibility = () => {
    let visibleCount = 0;

    productCards.forEach(card => {
      const category = card.dataset.category;
      const name = card.dataset.name.toLowerCase();
      
      const matchesFilter = currentFilter === "all" || category === currentFilter;
      const matchesSearch = name.includes(searchQuery);

      if (matchesFilter && matchesSearch) {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Tampilkan pesan kosong jika tidak ada produk yang cocok
    if (visibleCount === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
    }
  };

  // Event untuk Tab Kategori
  filterTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      // Hapus status aktif dari semua tab
      filterTabs.forEach(t => t.classList.remove("active"));
      // Tambahkan status aktif ke tab yang diklik
      e.target.classList.add("active");
      
      currentFilter = e.target.dataset.filter;
      updateProductVisibility();
    });
  });

  // Event untuk Kolom Pencarian (Real-time saat mengetik)
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase();
    updateProductVisibility();
  });

  // 6. Solusi Otomatis untuk Atribut Tautan Eksternal (Footer)
  // Menambahkan target="_blank" otomatis agar tidak perlu ubah HTML manual
  const footerSocials = document.querySelectorAll(".footer__socials a");
  footerSocials.forEach(link => {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // 7. Aksi Interaktif Tombol Beli (Toast Notification)
  // Membuat container untuk notifikasi secara dinamis via JS
  const toastContainer = document.createElement("div");
  toastContainer.className = "toast-container";
  document.body.appendChild(toastContainer);

  // Mengambil semua tombol "Beli" di dalam kartu produk
  const buyButtons = document.querySelectorAll(".product-card__footer .btn");

  buyButtons.forEach(btn => {
    btn.addEventListener("click", function(e) {
      // Mencegah halaman melompat ke atas jika tombol berupa tag <a>
      e.preventDefault(); 
      
      // Mengambil nama produk dari atribut 'data-name' pada elemen article pembungkusnya
      const card = this.closest(".product-card");
      const productName = card.getAttribute("data-name");

      // Memanggil fungsi untuk memunculkan notifikasi
      showToast(`🛒 ${productName} masuk keranjang!`);
      
      // Efek tombol mengecil sedikit saat diklik (feedback visual tambahan)
      this.style.transform = "scale(0.9)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });

  // Fungsi untuk membuat dan menghapus notifikasi
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = message;

    toastContainer.appendChild(toast);

    // Hapus notifikasi setelah 3 detik
    setTimeout(() => {
      toast.classList.add("fade-out");
      toast.addEventListener("animationend", () => {
        toast.remove();
      });
    }, 3000);
  }
});
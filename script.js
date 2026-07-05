document.addEventListener("DOMContentLoaded", () => {
    // Inisialisasi Elemen Utama
    const loadingScreen = document.getElementById("loading-screen");
    const loadingBar = document.getElementById("loading-bar");
    const loadingText = document.getElementById("loading-text");
    const mainContent = document.getElementById("main-content");
    const btnCards = document.querySelectorAll(".btn-card");
    const dynamicSections = document.querySelectorAll(".dynamic-section");

    // Kumpulan teks santai saat loading
    const loadingPhrases = [
        "Sebentar ya, Mang Ule lagi nyiapin guntingnya...",
        "Ngemasin handuk bersih dulu buat kamu...",
        "Lagi nyiapin tempat cukur paling ramah buat kamu...",
        "Sedikit lagi... Siap-siap tampil makin ganteng!"
    ];

    /* ==========================================================================
       1. SIMULASI LOADING SCREEN (2.5 - 3 Detik)
       ========================================================================== */
    let progress = 0;
    let phraseIndex = 0;

    // Ganti teks loading secara berkala setiap 800ms
    const textInterval = setInterval(() => {
        if (phraseIndex < loadingPhrases.length - 1) {
            phraseIndex++;
            loadingText.style.opacity = 0;
            
            setTimeout(() => {
                loadingText.textContent = loadingPhrases[phraseIndex];
                loadingText.style.opacity = 1;
            }, 200);
        }
    }, 800);

    // Animasi pergerakan progress bar
    const progressInterval = setInterval(() => {
        // Increment progress secara acak agar terasa natural
        progress += Math.floor(Math.random() * 8) + 4; 
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            clearInterval(textInterval);
            
            // Eksekusi transisi keluar setelah bar penuh
            setTimeout(terminateLoadingScreen, 400);
        }
        
        loadingBar.style.width = `${progress}%`;
    }, 100);

    // Fungsi untuk menyembunyikan loading screen dengan efek fade-out
    function terminateLoadingScreen() {
        loadingScreen.classList.add("fade-out");
        
        // Munculkan main content tepat setelah animasi fade-out loading selesai
        setTimeout(() => {
            mainContent.classList.remove("hidden");
            // Trigger reflow untuk animasi fade-in hero section
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 600);
    }

    /* ==========================================================================
       2. INTERAKSI DINAMIS PERGANTIAN SECTION
       ========================================================================== */
    btnCards.forEach(button => {
        button.addEventListener("click", () => {
            // Ambil target ID section dari atribut data-target
            const targetId = button.getAttribute("data-target");
            const targetSection = document.getElementById(targetId);

            // Jika tombol yang diklik sudah aktif, abaikan
            if (button.classList.contains("active")) return;

            // 1. Ganti status active pada tombol navigasi card
            btnCards.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // 2. Transisi keluar untuk section yang sedang aktif saat ini
            const currentActiveSection = document.querySelector(".dynamic-section.active-section");
            if (currentActiveSection) {
                currentActiveSection.style.opacity = "0";
                currentActiveSection.style.transform = "translateY(15px)";
                
                // Tunggu transisi keluar selesai sebelum menyembunyikannya secara penuh
                setTimeout(() => {
                    currentActiveSection.classList.remove("active-section");
                    
                    // 3. Tampilkan dan transisikan masuk section yang baru
                    activateTargetSection(targetSection);
                }, 450);
            } else {
                activateTargetSection(targetSection);
            }
        });
    });

    // Fungsi pembantu untuk memunculkan target section secara halus
    function activateTargetSection(section) {
        if (!section) return;

        section.classList.add("active-section");
        
        // Beri sedikit delay agar display: block diaplikasikan terlebih dahulu oleh browser
        setTimeout(() => {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
            
            // Secara otomatis scroll layar ke area konten dinamis jika dibuka di perangkat mobile
            if (window.innerWidth <= 1024) {
                const containerOffset = document.querySelector(".dynamic-sections-container").offsetTop;
                window.scrollTo({
                    top: containerOffset - 20,
                    behavior: "smooth"
                });
            }
        }, 50);
    }
});
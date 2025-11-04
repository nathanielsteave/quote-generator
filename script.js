document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Ambil Elemen DOM ---
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const newQuoteBtn = document.getElementById('new-quote-btn');
    const quoteDisplay = document.getElementById('quote-display');
    const quoteTextEl = document.getElementById('quote-text');
    const quoteAuthorEl = document.getElementById('quote-author');
    const copyBtn = document.getElementById('copy-btn');
    const loader = document.getElementById('loader');

    // --- 2. State Aplikasi ---
    // (DIPERBARUI) Kutipan lokal, tidak perlu API
    const localQuoteBatch = [
        {
            content: "It is our choices, Harry, that show what we truly are, far more than our abilities.",
            author: "Albus Dumbledore (Harry Potter and the Chamber of Secrets)"
        },
        {
            content: "May the Force be with you.",
            author: "Obi-Wan Kenobi (Star Wars)"
        },
        {
            content: "All we have to decide is what to do with the time that is given us.",
            author: "Gandalf (The Lord of the Rings: The Fellowship of the Ring)"
        },
        {
            content: "The only way to do great work is to love what you do.",
            author: "Steve Jobs"
        },
        {
            content: "Why do we fall? So that we can learn to pick ourselves up.",
            author: "Alfred Pennyworth (Batman Begins)"
        },
        {
            content: "I'm king of the world!",
            author: "Jack Dawson (Titanic)"
        },
        {
            content: "Life is like a box of chocolates. You never know what you're gonna get.",
            author: "Forrest Gump"
        },
        {
            content: "You are braver than you believe, stronger than you seem, and smarter than you think.",
            author: "Christopher Robin (Winnie the Pooh)"
        },
        {
            content: "The future has not been written. There is no fate but what we make for ourselves.",
            author: "John Connor (Terminator 2)"
        },
        {
            content: "Get busy living, or get busy dying.",
            author: "Andy Dufresne (The Shawshank Redemption)"
        }
    ];
    let currentIndex = 0;

    // --- 3. Logika Dark Mode ---
    // (Fungsi ini tetap sama, BUNGKUS DENGAN TRY...CATCH)
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        try {
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        } catch (e) { console.error("Gagal menyimpan preferensi dark mode:", e); }
        updateDarkModeIcon();
    });

    function loadDarkModePreference() {
        try {
            const isDarkMode = localStorage.getItem('darkMode') === 'true';
            if (isDarkMode) document.body.classList.add('dark-mode');
        } catch (e) { console.error("Gagal memuat preferensi dark mode:", e); }
        updateDarkModeIcon();
    }

    function updateDarkModeIcon() {
        const isDark = document.body.classList.contains('dark-mode');
        const iconClass = isDark ? 'fa-sun' : 'fa-moon';
        darkModeToggle.innerHTML = `<i class="fas ${iconClass}"></i>`;
    }

    // --- 4. Logika Quote Generator (Diperbarui) ---

    // (DIPERBARUI) Tidak perlu 'async' atau 'fetch'. Hanya tampilkan.
    function displayQuote() {
        // Sembunyikan loader (jika ada)
        quoteDisplay.classList.remove('loading');
        
        // Acak array saat pertama kali memuat
        if (currentIndex === 0) {
            localQuoteBatch.sort(() => Math.random() - 0.5);
        }
        
        const quote = localQuoteBatch[currentIndex];
        quoteTextEl.textContent = quote.content;
        quoteAuthorEl.textContent = `— ${quote.author}`;
    }

    // (DIPERBARUI) Fungsi untuk tombol "Next Quote"
    function getNextQuote() {
        currentIndex++;
        
        // Jika batch habis, acak ulang dan mulai dari 0
        if (currentIndex >= localQuoteBatch.length) {
            currentIndex = 0;
            localQuoteBatch.sort(() => Math.random() - 0.5);
        }
        
        // Tampilkan kutipan berikutnya
        displayQuote();
    }

    // --- 5. Fitur Tombol Aksi ---
    function copyToClipboard() {
        const textToCopy = `"${quoteTextEl.textContent}" ${quoteAuthorEl.textContent}`;
        try {
            // Gunakan execCommand sebagai fallback jika navigator.clipboard gagal di 'file://'
            const textArea = document.createElement('textarea');
            textArea.value = textToCopy;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            // Beri feedback visual
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
            }, 1500);

        } catch (e) {
            console.error("Gagal menyalin:", e);
            alert("Gagal menyalin kutipan.");
        }
    }

    // --- 6. Event Listeners ---
    newQuoteBtn.addEventListener('click', getNextQuote);
    copyBtn.addEventListener('click', copyToClipboard);

    // --- 7. Inisialisasi ---
    loadDarkModePreference();
    displayQuote(); // Langsung tampilkan kutipan pertama saat halaman dimuat

});
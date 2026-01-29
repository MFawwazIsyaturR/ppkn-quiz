// Data Soal berdasarkan Instruksi PDF
const quizData = [
    {
        img: "minangkabau.jpg",
        correct: "Suku bangsa yang menganut sistem kekerabatan matrilineal and memiliki tradisi merantau yang kuat dalam kehidupannya.",
        options: [
            "Suku bangsa dengan budaya maritim dan keterampilan pelayaran.",
            "Penduduk asli Pulau Papua dengan ciri fisik Melanesoid.",
            "Suku bangsa terbesar di Indonesia yang banyak mendiami Pulau Jawa.",
            "Kelompok masyarakat dari Sulawesi Utara yang dikenal sebagai Orang Manado."
        ]
    },
    {
        img: "bugis.jpg",
        correct: "Suku bangsa yang dikenal memiliki budaya maritim, keterampilan pelayaran, serta tradisi merantau.",
        options: [
            "Suku bangsa dengan sistem kekerabatan matrilineal.",
            "Penduduk asli daerah pegunungan Papua.",
            "Suku bangsa terbesar di Indonesia di wilayah Jawa.",
            "Kelompok masyarakat Sulawesi Utara yang hidup agraris."
        ]
    },
    {
        img: "honai.jpg",
        correct: "Rumah adat berbentuk bulat dengan atap jerami tebal yang berfungsi melindungi masyarakat dari suhu dingin di daerah pegunungan.",
        options: [
            "Rumah adat Betawi dengan teras luas sebagai ruang interaksi sosial.",
            "Rumah adat Jawa dengan struktur soko guru.",
            "Rumah adat Minangkabau sebagai tempat musyawarah keluarga besar."
        ]
    },
    {
        img: "tari-saman.jpg",
        correct: "Tarian yang menonjolkan nilai kekompakan, kerja sama, dan kebersamaan dalam kelompok masyarakat.",
        options: [
            "Tarian penyambutan tamu kehormatan.",
            "Tarian yang menampilkan unsur kepahlawanan.",
            "Ekspresi budaya masyarakat Sunda."
        ]
    },
    {
        img: "pempek-palembang.jpg",
        correct: "Makanan khas Palembang berbahan dasar ikan yang disajikan dengan kuah cuko bercita rasa asam dan pedas.",
        options: ["Makanan khas Surabaya dengan bahan utama cingur.", "Makanan khas Minangkabau dengan lauk bersantan.", "Makanan khas Makassar dengan kuah rempah kental."]
    },
    {
        img: "angklung.jpg",
        correct: "Alat musik bambu dari Jawa Barat yang dimainkan dengan cara digoyangkan menghasilkan bunyi harmonis.",
        options: ["Alat musik petik khas Nusa Tenggara NTT.", "Alat musik pukul tradisional Papua.", "Alat musik pukul khas Sulawesi Utara."]
    },
    {
        img: "wayang-kulit.webp",
        correct: "Media penyampaian nilai moral, pesan kehidupan, dan pendidikan karakter yang diwariskan secara turun-temurun.",
        options: ["Sekadar hiburan modern tanpa nilai budaya.", "Alat musik tradisional untuk permainan bersama.", "Busana adat yang digunakan dalam upacara resmi."]
    },
    {
        img: "snei-budaya.jpg",
        correct: "Menolak segala bentuk diskriminasi serta menghargai persamaan hak setiap warga negara tanpa membedakan ras.",
        options: ["Membedakan manusia berdasarkan ciri fisik.", "Mengutamakan kepentingan kelompok sendiri.", "Menjaga jarak dengan kelompok yang berbeda."]
    },
    {
        img: "keris.jpg",
        correct: "Nilai kebijaksanaan dan keteguhan dalam memegang prinsip hidup serta mengendalikan diri.",
        options: ["Kekuatan fisik semata.", "Kemampuan bertarung modern.", "Keterampilan berburu."]
    },
    {
        img: "snei-budaya.jpg", // Menggunakan snei-budaya.jpg sebagai representasi keberagaman suku/seni
        correct: "Menjaga persatuan dan kesatuan bangsa dengan saling menghormati perbedaan yang ada.",
        options: ["Mengutamakan budaya sendiri dibandingkan budaya lain.", "Menolak budaya dari daerah lain.", "Membatasi kerja sama antarwilayah."]
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 120; // 2 menit per soal
let userAnswers = []; // Menyimpan jawaban user untuk ditampilkan di hasil

window.onload = () => {
    loadQuestion();
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
};

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    icon.innerText = theme === 'light' ? '☀️' : '🌙';
}

function startQuiz() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 120;
    startTimer();

    const data = quizData[currentQuestion];
    document.getElementById('progress').innerText = `Soal ${currentQuestion + 1}/${quizData.length}`;
    document.getElementById('question-image').src = data.img;
    document.getElementById('drop-zone').innerText = "Seret jawaban ke sini";

    // Gabung dan acak pilihan jawaban [cite: 50]
    let allOptions = [...data.options, data.correct].sort(() => Math.random() - 0.5);

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    allOptions.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerText = opt;
        div.draggable = true;

        div.ondragstart = (e) => {
            e.dataTransfer.setData("text", opt);
            div.style.opacity = "0.4";
        };

        div.ondragend = () => {
            div.style.opacity = "1";
        };

        container.appendChild(div);
    });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        let mins = Math.floor(timeLeft / 60);
        let secs = timeLeft % 60;
        document.getElementById('timer').innerText = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        if (timeLeft <= 0) nextQuestion();
    }, 1000);
}

function allowDrop(e) {
    e.preventDefault();
    document.getElementById('drop-zone').classList.add('drag-over');
}

function drop(e) {
    e.preventDefault();
    const dropZone = document.getElementById('drop-zone');
    dropZone.classList.remove('drag-over');

    const answer = e.dataTransfer.getData("text");
    const isCorrect = answer === quizData[currentQuestion].correct;

    // Simpan jawaban user
    userAnswers.push({
        questionNum: currentQuestion + 1,
        userAnswer: answer,
        correctAnswer: quizData[currentQuestion].correct,
        isCorrect: isCorrect
    });

    if (isCorrect) {
        score += 10; // 10 poin per soal benar
        dropZone.style.borderColor = "#00cec9";
        dropZone.innerText = "Benar! ✨ +10";
    } else {
        dropZone.style.borderColor = "#ff7675";
        dropZone.innerText = "Kurang Tepat ❌";
    }

    setTimeout(() => {
        dropZone.style.borderColor = "";
        nextQuestion();
    }, 800);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    const maxScore = quizData.length * 10;
    document.getElementById('final-score').innerText = `Skor Akhir: ${score}/${maxScore}`;

    const summaryContainer = document.getElementById('answers-summary');
    let summaryHTML = '<div class="summary-title">📋 Rekap Jawaban</div>';

    userAnswers.forEach((ans, index) => {
        const statusClass = ans.isCorrect ? 'correct' : 'wrong';
        const statusIcon = ans.isCorrect ? '✅' : '❌';
        const points = ans.isCorrect ? '+10' : '0';

        summaryHTML += `
            <div class="answer-item ${statusClass}">
                <div class="answer-header">
                    <span class="q-num">Soal ${ans.questionNum}</span>
                    <span class="points">${points} poin ${statusIcon}</span>
                </div>
                <div class="answer-content">
                    <p><strong>Jawaban Anda:</strong> ${ans.userAnswer}</p>
                    ${!ans.isCorrect ? `<p class="correct-answer"><strong>Jawaban Benar:</strong> ${ans.correctAnswer}</p>` : ''}
                </div>
            </div>
        `;
    });

    summaryContainer.innerHTML = summaryHTML;
}
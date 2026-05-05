// home
let correctAnswer;

function runCaptcha() {
    const overlay = document.getElementById("Overlay");
    overlay.classList.add("show-modal");
    overlay.style.display = "flex"; // Ensure it shows
    generateQuestion();

    document.getElementById("check").onclick = function() {
        const userInput = document.getElementById("answer").value;
        if (parseInt(userInput) === correctAnswer) {
            unlockEverything();
        } else {
            alert("Try again, robot");
            document.getElementById("answer").value = "";
            generateQuestion();
        }
    };
}

function generateQuestion() {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    const c = Math.floor(Math.random() * 10);
    correctAnswer = (a * b) - c;
    document.getElementById("math").innerText = `Solve: (${a} * ${b}) - ${c}`;
}

function unlockEverything() {
    // 1. Hide the CAPTCHA modal
    const overlay = document.getElementById("Overlay");
    overlay.classList.remove("show-modal");
    overlay.style.display = "none";

    // 2. Hide the initial checkbox section
    const authSection = document.getElementById("initial-auth");
    if(authSection) authSection.style.display = "none";

    // 3. Reveal the site
    const fullSite = document.getElementById("full-site-content");
    if (fullSite) {
        fullSite.style.display = "block";
        alert("Verification successful!");
    }
}

// --- LIGHTBOX---
const images = ["200.webp", "charg.png", "clean-code.jpg", "download (1).jpg", "download.jpg", "download.png", "e-lock.png", "giphy.webp", "java.png", "keyboard1.jpg", "png.webp", "SVG.webp"];
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const overlay = document.getElementById('lightbox-overlay');
    const fullImg = document.getElementById('lightbox-img');
    fullImg.src = images[currentIndex];
    overlay.style.display = 'flex';
}

function closeLightbox(event) {
    if (!event || event.target.id === 'lightbox-overlay' || event.target.className === 'close-btn') {
        document.getElementById('lightbox-overlay').style.display = 'none';
    }
}

function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex >= images.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = images.length - 1;
    document.getElementById('lightbox-img').src = images[currentIndex];
}

// Modal Popup
window.onload = function() {
  document.getElementById("modal").classList.add("show-modal");
};

function hideMe() {
  document.getElementById("modal").classList.remove("show-modal");
}

// json
let factList = [];

fetch("JSON.json")
  .then(response => response.json())
  .then(data => {
    factList = data.web_facts; 
  })
  .catch(err => console.error("Initial fetch failed:", err));

function getFact() {
  if (factList.length > 0) {
    const random = factList[Math.floor(Math.random() * factList.length)];
    
    document.getElementById('type').innerText = random.type;
    document.getElementById('fact').innerText = random.text;
  } else {
    document.getElementById('fact').innerText = "Still loading facts...";
  }
}



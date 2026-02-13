const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Redirect to second page
yesBtn.addEventListener("click", () => {
    window.location.href = "second.html";
});

// No button moves randomly
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

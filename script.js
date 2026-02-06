const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let noClicks = 0;
let yesScale = 1;

const noTexts = [
    "tarong ba 😐",
    "suree nayan 🤨",
    "dili nako nimo love? 🥺",
    "chame nooo 😭",
    "dli ka gusto kiss? 😘"
];

// NO button moves only on hover
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 120 - 60;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// NO button click -> change its own text
noBtn.addEventListener("click", () => {
    if (noClicks < noTexts.length) {
        noBtn.textContent = noTexts[noClicks];
        noClicks++;
    }

    // YES button grows
    yesScale += 0.25;
    yesBtn.style.transform = `scale(${yesScale})`;
});

// YES button click
yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
});

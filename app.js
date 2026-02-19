const colors = ["red", "pink"];
    let interval;

    function createEmoji() {
        const emoji = document.createElement("div");
        emoji.innerHTML = "🗿";

        const size = Math.floor(Math.random() * 41) + 10; // 10–50px
        emoji.style.fontSize = size + "px";
        emoji.style.color = colors[Math.floor(Math.random() * colors.length)];

        emoji.style.left = Math.random() * window.innerWidth + "px";
        emoji.style.top = Math.random() * window.innerHeight + "px";

        const duration = Math.random() * 5 + 5;
        emoji.style.animationDuration = duration + "s";

        emoji.classList.add("emoji");
        document.body.appendChild(emoji);

        setTimeout(() => emoji.remove(), duration * 1000);
    }

    document.getElementById("startBtn").addEventListener("click", function() {
        this.style.display = "none"; // hide button after click
        interval = setInterval(createEmoji, 100);
    });
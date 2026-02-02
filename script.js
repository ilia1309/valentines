function accept() {
    const q = document.getElementById("question");
    const r = document.getElementById("result");

    q.classList.add("fade-out");

    setTimeout(() => {
        q.classList.add("hidden");
        r.classList.remove("hidden");
        r.classList.add("fade-in");
        spawnLove();
    }, 800);
}


function spawnLove() {
    for (let i = 0; i < 17; i++) {
        setTimeout(() => {
            const span = document.createElement("span");
            span.innerText = "მიყვარხარ ❤️";
            span.className = "love-fall";

            span.style.left = Math.random() * 90 + "vw";

            document.body.appendChild(span);

            setTimeout(() => span.remove(), 6000);
        }, i * 300); // delay each one
    }
}


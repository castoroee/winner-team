const correctAnswers = {

    q1: "3",

    q2: "obsidian",

    q3: "creeper",

    q4: "eye",

    q5: "ghast",

    q6: "diamond",

    q7: "axe",

    q8: "enderdragon",

    q9: "coal",

    q10: "warden"

};


function startQuiz() {

    const username =
        document.getElementById("username").value.trim();

    const age =
        document.getElementById("age").value.trim();

    const discord =
        document.getElementById("discordName").value.trim();


    if (!username || !age || !discord) {

        alert("⚠️ لطفاً تمام اطلاعات را وارد کن!");

        return;
    }


    if (age < 8) {

        alert("⛏️ برای عضویت در WINNER حداقل سن ۸ سال است.");

        return;
    }


    document
        .getElementById("formArea")
        .classList
        .add("hidden");


    document
        .getElementById("quizArea")
        .classList
        .remove("hidden");


    document
        .getElementById("quizArea")
        .scrollIntoView({
            behavior: "smooth"
        });
}



function checkQuiz() {

    let score = 0;


    for (let i = 1; i <= 10; i++) {

        const answer =
            document.querySelector(
                `input[name="q${i}"]:checked`
            );


        if (
            answer &&
            answer.value === correctAnswers[`q${i}`]
        ) {

            score++;

        }

    }


    document
        .getElementById("quizArea")
        .classList
        .add("hidden");


    document
        .getElementById("resultArea")
        .classList
        .remove("hidden");


    document.getElementById("score")
        .textContent = score;


    const title =
        document.getElementById("resultTitle");

    const message =
        document.getElementById("resultMessage");

    const icon =
        document.getElementById("resultIcon");

    const discordButton =
        document.getElementById("discordButton");

    const retryButton =
        document.getElementById("retryButton");


    if (score >= 7) {

        icon.textContent = "🏆";

        title.textContent =
            "🎉 تبریک! قبول شدی!";

        title.style.color =
            "#55ff55";


        message.textContent =
            "تو ثابت کردی که برای ورود به WINNER آماده‌ای! به تیم قدرتمند ما خوش اومدی! ⚔️🔥";


        discordButton.classList
            .remove("hidden");


        retryButton.classList
            .add("hidden");


        createConfetti();

    }

    else {

        icon.textContent = "💀";

        title.textContent =
            "❌ قبول نشدی!";

        title.style.color =
            "#ff4444";


        message.textContent =
            "برای ورود به WINNER باید حداقل ۷ پاسخ درست داشته باشی. دوباره تلاش کن و قوی‌تر برگرد! ⛏️🔥";


        discordButton.classList
            .add("hidden");


        retryButton.classList
            .remove("hidden");

    }


    document
        .getElementById("resultArea")
        .scrollIntoView({
            behavior: "smooth"
        });
}



function createConfetti() {

    const colors = [

        "#55ff55",

        "#00ff00",

        "#ffd700",

        "#ffffff"

    ];


    for (let i = 0; i < 80; i++) {

        const particle =
            document.createElement("div");


        particle.style.position =
            "fixed";


        particle.style.width =
            "8px";


        particle.style.height =
            "8px";


        particle.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];


        particle.style.left =
            Math.random() * 100 + "vw";


        particle.style.top =
            "-10px";


        particle.style.zIndex =
            "9999";


        particle.style.pointerEvents =
            "none";


        document.body.appendChild(
            particle
        );


        const duration =
            Math.random() * 2 + 2;


        particle.animate(

            [

                {
                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1
                },

                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 1000}deg)`,

                    opacity: 0
                }

            ],

            {

                duration:
                    duration * 1000,

                easing:
                    "linear"

            }

        );


        setTimeout(() => {

            particle.remove();

        }, duration * 1000);

    }

}

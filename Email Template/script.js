// ======================================================
// Premium Ticket Dashboard
// JavaScript
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Premium Dashboard Loaded");

    /* =====================================
            Loader
    ===================================== */

   const loader = document.querySelector(".loader");

window.addEventListener("load", () => {

    if (!loader) return;

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.remove();

    },600);

});


    /* =====================================
            Sidebar Active
    ===================================== */

    const navItems = document.querySelectorAll("nav li");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            navItems.forEach(i => {

                i.classList.remove("active");

            });

            item.classList.add("active");

        });

    });


    /* =====================================
            Cursor Glow
    ===================================== */

    const glow = document.querySelector(".cursor-glow");

if (glow) {

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

}


    /* =====================================
            Ripple Buttons
    ===================================== */

    const buttons = document.querySelectorAll(
        ".primary-btn,.secondary-btn,.icon-btn,.fab"
    );

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            ripple.style.position = "absolute";

            ripple.style.width = "20px";
            ripple.style.height = "20px";

            ripple.style.left =
                (e.clientX - rect.left) + "px";

            ripple.style.top =
                (e.clientY - rect.top) + "px";

            ripple.style.background =
                "rgba(255,255,255,.45)";

            ripple.style.borderRadius = "50%";

            ripple.style.transform =
                "translate(-50%,-50%) scale(0)";

            ripple.style.transition =
                "transform .6s ease, opacity .6s ease";

            this.appendChild(ripple);

            requestAnimationFrame(() => {

                ripple.style.transform =
                    "translate(-50%,-50%) scale(18)";

                ripple.style.opacity = "0";

            });

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });


    /* =====================================
            Magnetic Buttons
    ===================================== */

    buttons.forEach(button => {

        button.addEventListener("mousemove", e => {

            const rect = button.getBoundingClientRect();

            const x =
                e.clientX - rect.left - rect.width / 2;

            const y =
                e.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * .12}px,${y * .12}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });


    /* =====================================
            Glass Hover
    ===================================== */

    const cards = document.querySelectorAll(".glass");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "translateY(-6px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });


    /* =====================================
            Toast Notification
    ===================================== */

    const toast = document.querySelector(".toast");

    function showToast(message) {

        if (!toast) return;

        toast.querySelector("span").textContent = message;

        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";

        setTimeout(() => {

            toast.style.opacity = "0";
            toast.style.transform =
                "translateY(-120px)";

        }, 3000);

    }

    window.showToast = showToast;


    /* =====================================
            Copy Ticket ID
    ===================================== */

    const copyBtn =
        document.querySelector(".secondary-btn");

    if (copyBtn) {

        copyBtn.addEventListener("click", () => {

            navigator.clipboard.writeText(
                "#TKT-2026-0892A"
            );

            showToast("Ticket ID Copied");

        });

    }


    /* =====================================
            Scroll Reveal
    ===================================== */

    const revealElements =
        document.querySelectorAll(".glass");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(

                    [

                        {
                            opacity: 0,
                            transform:
                                "translateY(30px)"
                        },

                        {
                            opacity: 1,
                            transform:
                                "translateY(0)"
                        }

                    ],

                    {

                        duration: 700,

                        easing: "ease-out",

                        fill: "forwards"

                    }

                );

            }

        });

    });

    revealElements.forEach(el => {

        observer.observe(el);

    });
    /* =====================================
            Live Clock
    ===================================== */

    function updateClock() {

        const clock = document.querySelector(".live-clock");

        if (!clock) return;

        const now = new Date();

        clock.textContent = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

    }

    setInterval(updateClock, 1000);

    updateClock();


    /* =====================================
            Progress Ring Animation
    ===================================== */

    const progressRing = document.querySelector(".progress-ring");

    if (progressRing) {

        progressRing.animate(

            [
                {
                    transform: "scale(.7) rotate(-180deg)",
                    opacity: 0
                },
                {
                    transform: "scale(1) rotate(0deg)",
                    opacity: 1
                }
            ],

            {
                duration: 1000,
                easing: "ease-out",
                fill: "forwards"
            }

        );

    }


    /* =====================================
            Counter Animation
    ===================================== */

    const counters = document.querySelectorAll(".analytics-card h2");

    counters.forEach(counter => {

        const target = parseFloat(counter.innerText);

        if (isNaN(target)) return;

        let current = 0;

        const increment = target / 50;

        const timer = setInterval(() => {

            current += increment;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            if (target > 10) {

                counter.innerText = Math.floor(current);

            } else {

                counter.innerText = current.toFixed(1);

            }

        }, 25);

    });


    /* =====================================
            Theme Toggle
    ===================================== */

    const themeButton =
        document.querySelector(".ri-moon-clear-fill");

    if (themeButton) {

        themeButton.parentElement.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            showToast("Theme Changed");

        });

    }


    /* =====================================
            Notification Bell
    ===================================== */

    const bell =
        document.querySelector(".ri-notification-3-fill");

    if (bell) {

        setInterval(() => {

            bell.animate(

                [

                    { transform: "rotate(0deg)" },

                    { transform: "rotate(-20deg)" },

                    { transform: "rotate(20deg)" },

                    { transform: "rotate(0deg)" }

                ],

                {

                    duration: 600

                }

            );

        }, 7000);

    }


    /* =====================================
            Floating Background Animation
    ===================================== */

    const blobs = document.querySelectorAll(".blob");

    blobs.forEach((blob, index) => {

        blob.animate(

            [

                {

                    transform:
                        "translateY(0px) translateX(0px)"

                },

                {

                    transform:
                        `translateY(${20 + index * 10}px)
                         translateX(${15 + index * 15}px)`

                }

            ],

            {

                duration: 12000 + index * 3000,

                direction: "alternate",

                iterations: Infinity,

                easing: "ease-in-out"

            }

        );

    });


    /* =====================================
            Floating Action Button
    ===================================== */

    const fab = document.querySelector(".fab");

    if (fab) {

        fab.addEventListener("click", () => {

            showToast("Opening Support Chat...");

        });

    }


    /* =====================================
            Keyboard Shortcuts
    ===================================== */

    document.addEventListener("keydown", e => {

        if (e.key === "t") {

            showToast("Ticket Shortcut Activated");

        }

        if (e.key === "Escape") {

            document.body.classList.remove("light-mode");

        }

    });


    /* =====================================
            Hero Card Animation
    ===================================== */

    const hero = document.querySelector(".hero-card");

    if (hero) {

        hero.animate(

            [

                {

                    opacity: 0,

                    transform:
                        "translateY(40px)"

                },

                {

                    opacity: 1,

                    transform:
                        "translateY(0)"

                }

            ],

            {

                duration: 900,

                easing: "ease-out",

                fill: "forwards"

            }

        );

    }


    /* =====================================
            Dashboard Ready
    ===================================== */

    console.log(

        "%cPremium Ticket Dashboard Ready",

        "font-size:16px;color:#6C63FF;font-weight:bold;"

    );

});
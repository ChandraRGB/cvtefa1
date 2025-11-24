document.addEventListener("DOMContentLoaded", function () {
    // Mobile navigation toggle
    const navToggle = document.querySelector(".nav__toggle");
    const navList = document.querySelector(".nav__list");

    if (navToggle && navList) {
        navToggle.addEventListener("click", () => {
            navList.classList.toggle("nav__list--open");
        });

        navList.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navList.classList.remove("nav__list--open");
            });
        });
    }

    // Reveal on scroll using Intersection Observer
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && revealElements.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        // Fallback: show everything
        revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    // Animate skill bars when skills section becomes visible
    const skillsSection = document.querySelector("#skills");
    const skillItems = document.querySelectorAll(".skill");

    function animateSkills() {
        skillItems.forEach((item, index) => {
            const value = item.getAttribute("data-skill") || "0";
            const bar = item.querySelector(".skill__bar-fill");
            if (bar) {
                setTimeout(() => {
                    bar.style.width = value + "%";
                }, index * 120);
            }
        });
    }

    if (skillsSection && skillItems.length) {
        if ("IntersectionObserver" in window) {
            const skillsObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            animateSkills();
                            skillsObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.3 }
            );
            skillsObserver.observe(skillsSection);
        } else {
            animateSkills();
        }
    }

    // Contact form simple handling
    const form = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!form.checkValidity()) {
                formMessage.textContent = "Mohon lengkapi semua field dengan benar.";
                formMessage.classList.remove("form__message--success");
                formMessage.classList.add("form__message--error");
                return;
            }

            formMessage.textContent = "Terima kasih! Pesan Anda telah terkirim (simulasi).";
            formMessage.classList.remove("form__message--error");
            formMessage.classList.add("form__message--success");

            form.reset();
        });
    }
});

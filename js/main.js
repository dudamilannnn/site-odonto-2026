// ======================================
// HEADER
// ======================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

// ======================================
// BOTÃO VOLTAR AO TOPO
// ======================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ======================================
// FAQ
// ======================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

// ======================================
// ANIMAÇÃO AO ENTRAR NA TELA
// ======================================

const animatedElements = document.querySelectorAll(

    ".specialty-card, .tour-card, .team-card, .tech-card, .testimonial-card, .treatment-card, .experience article"

);

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {

        threshold: .15

    }

);

animatedElements.forEach(element => {

    element.classList.add("fade-up");

    observer.observe(element);

});

// ======================================
// FORMULÁRIO WHATSAPP
// ======================================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const treatment = document.getElementById("treatment").value;

        const message = document.getElementById("message").value.trim();

        const text =

`Olá!

Meu nome é ${name}.

Telefone: ${phone}

Tratamento de interesse:
${treatment}

Mensagem:
${message}`;

        const url =

`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

    });

}

// ======================================
// SCROLL SUAVE
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ======================================
// MENU MOBILE (futuro)
// ======================================

const menuButton = document.querySelector(".menu-toggle");

const navigation = document.querySelector("nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("open");

        menuButton.classList.toggle("active");

    });

}

// ======================================
// ANO AUTOMÁTICO NO FOOTER
// ======================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
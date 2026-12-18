const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".menu a");
const dots = document.querySelectorAll(".indicators div");
const menu = document.querySelector(".menu");
const pill = document.querySelector(".pill");
const burger = document.querySelector(".burger");

let activeIndex = 0;

const movePill = (link) => {
    const shrink = 16;
    const y = link.offsetTop + (link.offsetHeight - pill.offsetHeight) / 2;

    pill.style.width = link.offsetWidth - shrink + "px";
    pill.style.transform = `translate(${link.offsetLeft + shrink / 2}px, ${y}px)`;

    links.forEach((l) => l.classList.toggle("on-pill", l === link));
};

const setActive = (index) => {
    activeIndex = index;
    links.forEach((l, i) => l.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    movePill(links[index]);
};

const goTo = (index) => {
    window.scrollTo({
        top: sections[index].offsetTop,
        behavior: "smooth",
    });
    closeMenu();
};

const updateActiveOnScroll = () => {
    const middle = window.innerHeight / 2;
    sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= middle && rect.bottom > middle && i != activeIndex) {
            setActive(i);
        }
    });
};

const closeMenu = () => document.body.classList.remove("menu-open");

burger.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
});

links.forEach((link, i) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        goTo(i);
    });
    link.addEventListener("mouseenter", () => movePill(link));
});

menu.addEventListener("mouseleave", () => movePill(links[activeIndex]));

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goTo(i));
});

window.addEventListener("scroll", updateActiveOnScroll);

window.addEventListener("resize", () => movePill(links[activeIndex]));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeMenu();
    } else if (e.key === "ArrowDown" && activeIndex < sections.length - 1) {
        e.preventDefault();
        goTo(activeIndex + 1);
    } else if (e.key === "ArrowUp" && activeIndex > 0) {
        e.preventDefault();
        goTo(activeIndex - 1);
    }
});

setActive(0);
updateActiveOnScroll();

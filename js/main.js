let d2 = document.querySelector(".about_me");
let d2_value = 'I am Muhammad Zayyan a frontend developer with a passion for crafting immersive digital experiences With a keen eye for design and a proficiency in HTML, CSS, and JavaScript, I specialize in translating creative concepts into visually appealing and functional websites.My journey in web development has equipped me with the skills to create responsive and user - friendly interfaces that developer and contribute to building the next generation of the web.';
let n2 = 0;

let s3 = setInterval(() => {
    d2.innerHTML += d2_value[n2];
    n2 += 1;
    if (n2 >= d2_value.length) {
        clearInterval(s3);
    }
}, 35);

let observer = new IntersectionObserver((e) => {
    e.forEach((e) => {
        console.log(e);
        if (e.isIntersecting) {
            e.target.classList.add('show');
        }
        else if (!e.isIntersecting && window.innerWidth > 580) {
            e.target.classList.remove('show');
        }
    })
})


let hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));


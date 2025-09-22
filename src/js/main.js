/* Your JS here. */

//navigation bar progress setting
window.addEventListener('scroll', () => {
    const navigation_bar = document.querySelector('.navigation-bar');
    const progress_bar = document.querySelector('.progress-bar');
    const scroll_top = window.pageYOffset; 
    const scroll_height = window.innerHeight; 
    const doc_height = document.documentElement.scrollHeight; 

    if (scroll_top > 50) {
        navigation_bar.classList.add('scrolled'); 
    } else {
        navigation_bar.classList.remove('scrolled');
    }

    const page_progress = (scroll_top / (doc_height - scroll_height)) * 100;
    progress_bar.style.width = page_progress + '%';

    updateNavigation();
});

function updateNavigation() {
    const navigation_links = document.querySelectorAll('.navigation-link');
    const sections = document.querySelectorAll('section');
    const scroll_pos = window.pageYOffset + 100; 

    sections.forEach((section, index) => {  
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scroll_pos >= sectionTop && scroll_pos < sectionTop + sectionHeight) {
            navigation_links.forEach(link => link.classList.remove('active'));
            navigation_links[index].classList.add('active');
        }
    });

    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
        navigation_links.forEach(link => link.classList.remove('active'));
        navigation_links[navigation_links.length - 1].classList.add('active');
    }


}

// smooth scroll 
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        e.preventDefault(); //stop default jump behavior
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                block: 'start',
                behavior: 'smooth'
            });
        }

    });
});

//carousel change slide
let current = 0;
function nextSlide(dir) {
    const slides = document.getElementById('carousel-slides');
    current += dir;

    if (current > 2) {
        current = 0; 
    } else if (current < 0) {
        current = 2;
    } 

    slides.style.transform = `translateX(${-current * 100}%)`;
}

setInterval(() => {
    nextSlide(1); 
}, 6000); 



//Model Window Management

const content = {
    badminton: {
        title: 'Badminton',
        content: 'Strategic sport that keeps me active and competitive',
        image: '🏸'},
    gym: {
        title: 'Fitness Journey',
        content: 'Building strength and maintaining a healthy lifestyle',
        image: '💪'},
    music: {
        title: 'Musical Exploration',
        content: 'Favorite artists: Neo, Usher, Jay Park',
        image: '🎵'},
    anime: {
        title: 'Anime Enthusiast',
        content: 'Favorite: AOT, Demon Slayer, One Punch Man',
        image: '🎌'},
    cooking: {
        title: 'Culinary Adventures',
        content: 'I enjoy trying out and making different cuisines from the world. Feel free to DM me for new recipes!',
        image: '👨‍🍳'}, 
    party: {
        title: 'Social Connections',
        content: 'Connecting with friends and release pressure.',
        image: '🎉'}
};



function openModal(t) {
    const m = document.getElementById('modal');
    const mb = document.getElementById('modal-body');
    const c = content[t]; 

    mb.innerHTML = `
        <div class="modal-img">${c.image}</div>
        <h2 class="modal-title">${c.title}</h2>
        <p class="modal-text">${c.content}</p>`; 

    m.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const m = document.getElementById('modal');
    m.classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal(); 
    }
});




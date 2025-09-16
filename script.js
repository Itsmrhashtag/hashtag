document.addEventListener('DOMContentLoaded', () => {

    const contactForm = document.getElementById('contact-form');
    const thanksMessage = document.getElementById('thanks-message');

    // Check if the current URL has the #thanks hash
    if (window.location.hash === '#thanks') {
        // If it does, hide the form and show the thank you message
        if (contactForm) contactForm.style.display = 'none';
        if (thanksMessage) thanksMessage.classList.remove('hidden');

        // Optional: clean up the URL after a few seconds
        setTimeout(() => {
            history.replaceState(null, null, window.location.pathname);
        }, 3000); // Removes the #thanks from URL after 3 seconds
    }

    // --- Smooth Scrolling for Header Links ---
    document.querySelectorAll('header a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent the default browser jump
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Mobile Navigation Logic ---
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('nav ul');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // When a link is clicked on mobile, close the menu
                navLinks.classList.remove('active');
                menuBtn.classList.remove('active');
            });
        });
    }

    // --- Pre-Loader ---
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        loader.classList.add('loaded');
    });

    // --- Scroll Fade-in Animation for Content ---
    const faders = document.querySelectorAll('.scroll-fade');
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });
    faders.forEach(fader => scrollObserver.observe(fader));


    // --- GSAP and Three.js Integration ---
    gsap.registerPlugin(ScrollTrigger);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 80);
    const renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector('#threejs-canvas'),
        alpha: true
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    const pointLight = new THREE.PointLight(0xffffff, 1.5);
    pointLight.position.set(0, 0, 100);
    scene.add(pointLight);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);
    const coreGeometry = new THREE.IcosahedronGeometry(10, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({ color: 0x64ffda, wireframe: true });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    mainGroup.add(core);
    const nodeGeometry = new THREE.SphereGeometry(0.5, 24, 24);
    for(let i=0; i<300; i++) {
        const nodeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x222222 });
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        const angle = i * 0.2;
        const radius = 20 + Math.random() * 80;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = THREE.MathUtils.randFloatSpread(50);
        node.position.set(x,y,z);
        mainGroup.add(node);
    }
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2,
        }
    });
    tl.to(mainGroup.rotation, { x: Math.PI * 0.5, y: Math.PI * 4, z: Math.PI * 1, })
      .to(camera.position, { z: 20, }, "<");
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    function animate() {
        requestAnimationFrame(animate);
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.01;
        camera.position.y += (mouseY * 5 - camera.position.y) * 0.01;
        camera.lookAt(scene.position);
        core.rotation.x += 0.001;
        core.rotation.y += 0.001;
        renderer.render(scene, camera);
    }
    animate();

    // --- Terminal Modal Logic ---
    const launchBtn = document.getElementById('launch-terminal');
    const terminalModal = document.getElementById('terminal-modal');
    const closeModalBtn = terminalModal.querySelector('.close-btn');
    const terminalFrame = terminalModal.querySelector('iframe');
    const openTerminal = (command = null) => {
        let src = 'terminal/index.html';
        if (command) { src += `?command=${encodeURIComponent(command)}`; }
        terminalFrame.src = src;
        terminalModal.classList.remove('hidden');
    };
    const closeTerminal = () => {
        terminalModal.classList.add('hidden');
        terminalFrame.src = 'about:blank';
    };
    launchBtn.addEventListener('click', () => openTerminal());
    closeModalBtn.addEventListener('click', closeTerminal);
    document.querySelectorAll('.button-terminal').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const command = button.getAttribute('data-command');
            openTerminal(command);
        });
    });
});
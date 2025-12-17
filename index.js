// --- GLOBAL VARIABLES ---
let camera, scene, renderer, starsMesh;
let blackHoleGroup; // Grup untuk objek Black Hole
let solarSystem; // Grup untuk Tata Surya
let comets = []; 
let planets = []; 
let isModalOpen = false;
let isFullViewOpen = false;
let isMouseOnScreen = true;
let isHoveringInteractive = false;
let mouseX = 0, mouseY = 0;

// Variabel untuk melacak kecepatan mouse
let lastMouseX = 0;
let lastMouseY = 0;
let mouseVelocity = 0;

// Posisi asli Tata Surya
const solarOriginalPos = new THREE.Vector3(25, 12, -20);
let isSolarSystemCaptured = false;

// --- RENDER FUNCTIONS (HTML Generation) ---

// Pastikan data.js sudah dimuat
if (typeof projects === 'undefined' || typeof experiences === 'undefined') {
    console.error("Error: data.js belum dimuat.");
}

// 1. Render Kartu Proyek
function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = "interactive-element group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-primary/40 transition-all duration-500 transform hover:-translate-y-2 glass-card border border-gray-800";
    card.onclick = () => openModal(index);
    
    card.innerHTML = `
        <div class="h-64 overflow-hidden relative">
            <img src="${project.thumbnail}" alt="${project.title}" class="w-full h-full object-cover transition duration-700 group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-90 transition duration-300 group-hover:opacity-70"></div>
            <div class="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 border border-white/20 transform translate-y-4 group-hover:translate-y-0">
                <i data-lucide="maximize-2" class="text-white w-5 h-5"></i>
            </div>
        </div>
        <div class="absolute bottom-0 p-6 w-full translate-y-2 group-hover:translate-y-0 transition duration-500">
            <span class="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">${project.category}</span>
            <h3 class="text-2xl font-bold text-white mb-2 leading-tight">${project.title}</h3>
            <div class="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition duration-500 delay-100">
                ${project.tags.slice(0, 3).map(tag => `<span class="text-[10px] uppercase tracking-wide bg-white/10 px-2 py-1 rounded text-gray-300 border border-white/10">${tag}</span>`).join('')}
            </div>
        </div>
    `;
    return card;
}

// Render Grid
const projectGrid = document.getElementById('projects-grid');
if(projectGrid && typeof projects !== 'undefined') {
    projects.slice(0, 3).forEach((project, index) => {
        projectGrid.appendChild(createProjectCard(project, index));
    });

    const allProjectGrid = document.getElementById('all-projects-grid');
    if (allProjectGrid) {
        projects.forEach((project, index) => {
            allProjectGrid.appendChild(createProjectCard(project, index));
        });
    }
}

// 2. Render Sertifikat
const certGrid = document.getElementById('certificates-grid');
if(certGrid && typeof certificates !== 'undefined') {
    certificates.forEach(cert => {
        const el = document.createElement('div');
        el.className = "interactive-element p-6 glass-card rounded-2xl border border-gray-700 hover:border-primary/50 transition duration-300 hover:transform hover:-translate-y-1 flex items-start gap-4";
        el.innerHTML = `
            <div class="w-12 h-12 rounded-lg flex items-center justify-center border border-white/10 overflow-hidden bg-white/5">
                <img src="${cert.logo}" alt="${cert.title}" class="w-full h-full object-cover">
            </div>
            <div>
                <h3 class="text-lg font-bold text-white leading-tight mb-1">${cert.title}</h3>
                <p class="text-sm text-gray-400 mb-1">${cert.issuer}</p>
                <p class="text-xs text-primary font-mono">${cert.date}</p>
            </div>
        `;
        certGrid.appendChild(el);
    });
}

// 3. Render Pengalaman Kerja (UPDATED)
const expList = document.getElementById('experience-list');
if(expList && typeof experiences !== 'undefined') {
    experiences.forEach((exp, index) => {
        const isEven = index % 2 === 0;
        const item = document.createElement('div');
        item.className = "relative mb-16 md:flex md:justify-between items-center w-full group interactive-element";
        
        // Menambahkan wrapper 'glass-card' dan mengubah warna teks deskripsi menjadi 'text-white'
        const contentDiv = `
            <div class="md:w-[45%] mb-4 md:mb-0 ${isEven ? 'order-1 pr-8' : 'order-2 pl-8'}">
                <div class="glass-card p-6 rounded-xl border border-gray-700 hover:border-primary/50 transition duration-300 ${isEven ? 'md:text-right' : ''}">
                    <h3 class="text-2xl font-bold text-white group-hover:text-primary transition duration-300">${exp.role}</h3>
                    <p class="text-secondary font-medium mb-2">${exp.company}</p>
                    <p class="text-white text-sm leading-relaxed">${exp.description}</p>
                </div>
            </div>
        `;

        const dotDiv = `
            <div class="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-dark z-10 shadow-[0_0_20px_rgba(99,102,241,0.6)] group-hover:scale-150 transition duration-300"></div>
        `;

        const dateDiv = `
            <div class="md:w-[45%] ${isEven ? 'order-2 pl-8 hidden md:block' : 'order-1 pr-8 text-right hidden md:block'}">
                <span class="text-5xl font-bold text-gray-800/50 absolute ${isEven ? 'top-0' : 'top-0 right-8'}">${exp.period.split('-')[0].trim()}</span>
                <span class="relative z-10 text-gray-300 font-mono">${exp.period}</span>
            </div>
        `;

        item.innerHTML = isEven ? contentDiv + dotDiv + dateDiv : dateDiv + dotDiv + contentDiv;
        expList.appendChild(item);
    });
}

// Init Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// --- VIEW & MODAL MANAGEMENT ---

function openFullPortfolio() {
    const fullView = document.getElementById('full-portfolio-view');
    fullView.classList.remove('hidden');
    setTimeout(() => { fullView.classList.add('active'); }, 10);
    document.body.style.overflow = 'hidden';
    updateInteractiveListeners();
}

function closeFullPortfolio() {
    const fullView = document.getElementById('full-portfolio-view');
    fullView.classList.remove('active');
    setTimeout(() => { fullView.classList.add('hidden'); }, 500);
    document.body.style.overflow = 'auto';
}

function openModal(index) {
    if(typeof projects === 'undefined') return;
    
    const p = projects[index];
    document.getElementById('modal-title').innerText = p.title;
    document.getElementById('modal-category').innerText = p.category;
    document.getElementById('modal-desc').innerText = p.description;
    document.getElementById('modal-main-image').src = p.thumbnail;
    
    const featureList = document.getElementById('modal-features');
    featureList.innerHTML = p.features.map(f => `<li class="flex items-start gap-2"><span class="mt-1.5 w-1.5 h-1.5 bg-primary rounded-full"></span><span class="text-gray-400 text-sm">${f}</span></li>`).join('');
    
    const tagList = document.getElementById('modal-tags');
    tagList.innerHTML = p.tags.map(t => `<span class="px-3 py-1 bg-white/5 rounded-lg text-xs font-medium text-gray-300 border border-white/10">${t}</span>`).join('');
    
    const galleryDiv = document.getElementById('modal-gallery');
    galleryDiv.innerHTML = p.gallery.map(img => `
        <div class="cursor-pointer overflow-hidden rounded-lg border border-gray-700 h-full relative group" onclick="document.getElementById('modal-main-image').src='${img}'">
            <img src="${img}" class="w-full h-full object-cover group-hover:opacity-50 transition">
        </div>
    `).join('');
    
    if (typeof lucide !== 'undefined') lucide.createIcons();
    
    const modal = document.getElementById('project-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    isModalOpen = true;
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    
    const fullView = document.getElementById('full-portfolio-view');
    if(!fullView.classList.contains('active')) {
        document.body.style.overflow = 'auto';
    }
    isModalOpen = false;
}

const modalEl = document.getElementById('project-modal');
if(modalEl) {
    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeModal();
    });
}

// --- THREE.JS ANIMATION (BLACK HOLE, COMETS & SOLAR SYSTEM) ---

const updateInteractiveListeners = () => {
    const elements = document.querySelectorAll('a, button, .interactive-element, input, textarea');
    elements.forEach(el => {
        el.addEventListener('mouseenter', () => isHoveringInteractive = true);
        el.addEventListener('mouseleave', () => isHoveringInteractive = false);
    });
};

const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    scene = new THREE.Scene();
    // Efek kabut hitam pekat untuk kedalaman
    scene.fog = new THREE.FogExp2(0x000000, 0.02);
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 25;

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 1. Static Stars
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPos = new Float32Array(starCount * 3);
    for(let i = 0; i < starCount * 3; i++) {
        starPos[i] = (Math.random() - 0.5) * 200;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, transparent: true, opacity: 0.8 });
    starsMesh = new THREE.Points(starGeo, starMat);
    scene.add(starsMesh);

    // 2. Solar System (Matahari dan Planet)
    solarSystem = new THREE.Group();
    // Posisi awal di pojok kanan atas
    solarSystem.position.copy(solarOriginalPos); 
    scene.add(solarSystem);

    // Matahari (UKURAN DIPERBESAR)
    const sunGeo = new THREE.SphereGeometry(6.0, 32, 32); // Diperbesar dari 2.5
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 }); 
    const sun = new THREE.Mesh(sunGeo, sunMat);
    const sunLight = new THREE.PointLight(0xffdd00, 1, 100);
    sun.add(sunLight);
    solarSystem.add(sun);

    // Planet-planet
    const planetColors = [0xff4444, 0x44ff44, 0x4444ff, 0xff00ff, 0x00ffff];
    for(let i=0; i<5; i++) {
        // UKURAN PLANET DIPERBESAR
        const pGeo = new THREE.SphereGeometry(0.8 + Math.random() * 0.5, 16, 16); // Diperbesar dari 0.3
        const pMat = new THREE.MeshBasicMaterial({ color: planetColors[i] });
        const planet = new THREE.Mesh(pGeo, pMat);
        
        // Jarak orbit diperlebar sedikit agar tidak menabrak matahari yang besar
        const dist = 9 + (i * 4); 
        const speed = 0.2 + Math.random() * 0.3;
        const angle = Math.random() * Math.PI * 2;
        
        planet.userData = { dist, speed, angle };
        solarSystem.add(planet);
        planets.push(planet);
    }

    // 3. BLACK HOLE (Cursor Avatar)
    blackHoleGroup = new THREE.Group();
    scene.add(blackHoleGroup);

    // a. Event Horizon (Bola Hitam)
    const bhGeo = new THREE.SphereGeometry(0.6, 32, 32);
    const bhMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const blackHole = new THREE.Mesh(bhGeo, bhMat);
    blackHoleGroup.add(blackHole);

    // b. Accretion Disk (Cincin Bercahaya)
    const diskGeo = new THREE.RingGeometry(0.7, 1.4, 64);
    const diskMat = new THREE.MeshBasicMaterial({ 
        color: 0x8a2be2, 
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending 
    });
    const accretionDisk = new THREE.Mesh(diskGeo, diskMat);
    accretionDisk.rotation.x = Math.PI / 3; 
    accretionDisk.rotation.y = Math.PI / 6; 
    blackHoleGroup.add(accretionDisk);

    // 4. COMETS
    const cometCount = 20; 
    const trailLength = 15; 

    for (let i = 0; i < cometCount; i++) {
        const headGeo = new THREE.SphereGeometry(0.12, 8, 8);
        const headMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        const head = new THREE.Mesh(headGeo, headMat);
        
        const trailGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(trailLength * 3);
        trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const colors = new Float32Array(trailLength * 3);
        const color = new THREE.Color(0x6366f1);
        
        for(let j=0; j<trailLength; j++) {
            const ratio = j / trailLength;
            colors[j*3] = color.r * ratio;
            colors[j*3+1] = color.g * ratio;
            colors[j*3+2] = color.b * ratio;
        }
        trailGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const trailMat = new THREE.LineBasicMaterial({ 
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            linewidth: 2 
        });
        const trail = new THREE.Line(trailGeo, trailMat);

        head.position.set((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 10);
        
        const cometData = {
            head: head,
            trail: trail,
            velocity: new THREE.Vector3((Math.random()-0.5)*0.1, (Math.random()-0.5)*0.1, 0),
            maxSpeed: 0.6,
            wanderTarget: new THREE.Vector3(),
            history: [] 
        };

        for(let k=0; k<trailLength; k++) {
            cometData.history.push(head.position.clone());
        }

        scene.add(head);
        scene.add(trail);
        comets.push(cometData);
    }

    // Mouse Listeners
    document.addEventListener('mousemove', (event) => {
        const vHeight = 2 * Math.tan((camera.fov * Math.PI / 180) / 2) * camera.position.z;
        const vWidth = vHeight * camera.aspect;
        
        mouseX = ((event.clientX / window.innerWidth) * vWidth) - (vWidth / 2);
        mouseY = -((event.clientY / window.innerHeight) * vHeight) + (vHeight / 2);
        
        isMouseOnScreen = true;
    });

    document.addEventListener('mouseleave', () => isMouseOnScreen = false);
    document.addEventListener('mouseenter', () => isMouseOnScreen = true);

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();

    const animate = () => {
        requestAnimationFrame(animate);
        const delta = clock.getDelta();
        
        // --- LOGIKA MOUSE VELOCITY ---
        // Hitung kecepatan mouse berdasarkan jarak dari frame sebelumnya
        const distMouse = Math.sqrt((mouseX - lastMouseX)**2 + (mouseY - lastMouseY)**2);
        mouseVelocity = distMouse; // Simpan kecepatan
        lastMouseX = mouseX;
        lastMouseY = mouseY;

        // 1. Update Black Hole Position
        if (isMouseOnScreen) {
            blackHoleGroup.position.x += (mouseX - blackHoleGroup.position.x) * 0.1;
            blackHoleGroup.position.y += (mouseY - blackHoleGroup.position.y) * 0.1;
        }
        accretionDisk.rotation.z -= 0.05;

        // 2. Stars
        starsMesh.rotation.y += 0.0005;

        // 3. Solar System Logic (Interaksi dengan Black Hole)
        // Hitung jarak Black Hole dari posisi ASLI Tata Surya
        const distBHToOriginal = blackHoleGroup.position.distanceTo(solarOriginalPos);
        
        // Logika Capture/Release UPDATED
        const speedThreshold = 0.5; // Diturunkan agar "agak cepat" sudah cukup melepas
        const captureDistance = 35.0; // Jarak untuk mulai menangkap (cukup dekat)
        const releaseDistance = 45.0; // Jarak maksimal terseret (agar tidak ikut terus)

        // Kondisi Lepas (Release):
        // 1. Gerakan mouse "agak cepat" (Velocity > Threshold)
        // 2. ATAU Kursor terlalu jauh dari posisi asli tata surya (agar tidak ikut ke ujung dunia)
        if (mouseVelocity > speedThreshold || distBHToOriginal > releaseDistance) {
            isSolarSystemCaptured = false;
        } else if (!isSolarSystemCaptured && distBHToOriginal < captureDistance) {
            // Kondisi Tangkap (Capture):
            // Hanya jika dekat dengan tata surya dan belum tertangkap
            isSolarSystemCaptured = true;
        }

        // Tentukan Target Posisi Tata Surya
        let targetPos;
        if (isSolarSystemCaptured) {
            // Jika tertangkap, targetnya adalah posisi Black Hole (ikut mengorbit/menempel)
            targetPos = blackHoleGroup.position;
            // Tambahkan sedikit rotasi agar terlihat terseret pusaran
            solarSystem.rotation.z += 0.002;
        } else {
            // Jika bebas, targetnya adalah posisi asal di pojok kanan atas
            targetPos = solarOriginalPos;
            // Kembalikan rotasi pelan-pelan ke 0 (opsional, atau biarkan tetap miring)
            solarSystem.rotation.z *= 0.95; 
        }

        // Gerakkan Tata Surya ke target dengan Lerp (Halus)
        // Lerp factor 0.03 memberikan efek "tertarik" yang agak berat
        solarSystem.position.lerp(targetPos, 0.03);

        // Rotasi Planet Mengelilingi Matahari
        planets.forEach(p => {
            p.userData.angle += p.userData.speed * delta * 0.5;
            p.position.x = Math.cos(p.userData.angle) * p.userData.dist;
            p.position.z = Math.sin(p.userData.angle) * p.userData.dist * 0.5;
            p.position.y = Math.sin(p.userData.angle) * 0.5;
        });

        // 4. Comet Physics (RAPAT)
        comets.forEach(obj => {
            const { head, trail, velocity, history } = obj;
            
            // Logic: Black Hole Gravity
            if (isMouseOnScreen && !isHoveringInteractive) {
                const targetPos = blackHoleGroup.position.clone();
                const directionToCenter = new THREE.Vector3().subVectors(targetPos, head.position);
                const distance = directionToCenter.length();
                directionToCenter.normalize();

                const gravityStrength = 0.5 / (Math.max(distance, 0.3)); 
                
                const swirlDirection = new THREE.Vector3().crossVectors(directionToCenter, new THREE.Vector3(0, 0, 1)).normalize();
                
                velocity.add(directionToCenter.multiplyScalar(gravityStrength * 0.2)); 
                velocity.add(swirlDirection.multiplyScalar(0.02)); 
                
                velocity.multiplyScalar(0.94);

            } else {
                // Mode Scatter / IDLE (SANGAT LAMBAT)
                if (Math.random() < 0.01) { 
                    obj.wanderTarget.set(
                        (Math.random() - 0.5) * 30,
                        (Math.random() - 0.5) * 30,
                        (Math.random() - 0.5) * 10
                    );
                }
                const target = obj.wanderTarget;
                const steer = new THREE.Vector3().subVectors(target, head.position);
                
                steer.multiplyScalar(0.001); 
                velocity.add(steer);
                
                velocity.multiplyScalar(0.92);
            }

            const speed = velocity.length();
            const maxSpeed = isHoveringInteractive ? obj.maxSpeed * 3.0 : obj.maxSpeed; 
            if (speed > maxSpeed) velocity.normalize().multiplyScalar(maxSpeed);
            
            head.position.add(velocity);
            
            history.pop(); 
            history.unshift(head.position.clone());

            const positions = trail.geometry.attributes.position.array;
            for(let k=0; k < history.length; k++) {
                positions[k*3] = history[k].x;
                positions[k*3+1] = history[k].y;
                positions[k*3+2] = history[k].z;
            }
            trail.geometry.attributes.position.needsUpdate = true;
        });

        // Parallax
        camera.position.x += (mouseX * 0.02 - camera.position.x) * 0.02;
        camera.position.y += (mouseY * 0.02 - camera.position.y) * 0.02;
        
        renderer.render(scene, camera);
    };

    animate();
    updateInteractiveListeners();
};

document.addEventListener('DOMContentLoaded', initThreeJS);

window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    if(window.scrollY > 50) {
        nav.classList.add('shadow-lg', 'bg-black/80');
        nav.classList.remove('glass-card');
    } else {
        nav.classList.remove('shadow-lg', 'bg-black/80');
        nav.classList.add('glass-card');
    }
});
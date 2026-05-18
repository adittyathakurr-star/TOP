// ==========================================
// 1. DYNAMIC NAVIGATION CONTROLLER
// ==========================================
function navigateTo(screenId) {
    // Hide all architectural views
    document.querySelectorAll('section').forEach(screen => {
        screen.classList.remove('active');
    });
    // Activate target element view
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// ==========================================
// 2. WEBCAM INTERFACE & AI HUD SIMULATOR
// ==========================================
let streamInstance = null;
let meshAnimationLoop = null;

async function startWebcam() {
    const video = document.getElementById('webcam');
    const canvas = document.getElementById('faceMeshOverlay');
    const ctx = canvas.getContext('2d');

    try {
        // Fetch active hardware media streams
        streamInstance = await navigator.mediaDevices.getUserMedia({ 
            video: { width: 640, height: 480, facingMode: "user" }, 
            audio: false 
        });
        video.srcObject = streamInstance;
        
        // Match canvas metrics coordinate planes with layout structures
        video.onloadedmetadata = () => {
            canvas.width = video.clientWidth;
            canvas.height = video.clientHeight;
            // Initiate simulated AI analytical routines
            runSimulatedFaceMesh(ctx, canvas.width, canvas.height);
            triggerBiometricTimeline();
        };
    } catch (err) {
        console.error("Camera access denied or unavailable: ", err);
        alert("Webcam Initialization Failed. Simulating offline fallback engine mapping.");
        triggerBiometricTimeline(); // Keep timeline running for presentation if no camera found
    }
}

function stopWebcam() {
    if (streamInstance) {
        streamInstance.getTracks().forEach(track => track.stop());
    }
    cancelAnimationFrame(meshAnimationLoop);
}

// Draw dynamic holographic face landmark points on canvas
function runSimulatedFaceMesh(ctx, w, h) {
    function drawLoop() {
        ctx.clearRect(0, 0, w, h);
        
        const time = Date.now() * 0.003;
        // Map relative coordinate center matrices
        const cx = w / 2 + Math.sin(time) * 10;
        const cy = h / 2 + Math.cos(time * 0.5) * 8;
        
        ctx.strokeStyle = '#10b981'; // Neon Green
        ctx.lineWidth = 1.5;
        
        // Draw AI Bounding Box around simulated features
        ctx.strokeRect(cx - 65, cy - 80, 130, 160);
        
        // Generate simulated dynamic coordinate array points (Eyes, Nose, Mouth structure)
        const points = [
            {x: cx - 30, y: cy - 20}, {x: cx + 30, y: cy - 20}, // Eyes
            {x: cx, y: cy + 10},                               // Nose
            {x: cx - 20, y: cy + 40}, {x: cx + 20, y: cy + 40}, // Mouth outer
            {x: cx, y: cy + 45}
        ];
        
        // Render tracked tracking dots
        ctx.fillStyle = '#06b6d4'; // Neon Blue
        points.forEach(pt => {
            ctx.beginPath();
            ctx.arc(pt.x + Math.sin(time * 5) * 2, pt.y + Math.cos(time * 3) * 2, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        meshAnimationLoop = requestAnimationFrame(drawLoop);
    }
    drawLoop();
}

// Multi-stage sequential AI verification timeline updates
function triggerBiometricTimeline() {
    const scanStatus = document.getElementById('scanStatus');
    const livenessStatus = document.getElementById('livenessStatus');
    const successStatus = document.getElementById('successStatus');
    const nextBtn = document.getElementById('biometricNextBtn');

    setTimeout(() => {
        scanStatus.className = "status-item verified";
        scanStatus.innerText = "Matrix Scan: Complete";
        livenessStatus.className = "status-item loading";
        livenessStatus.innerText = "Analyzing Pulse & Liveness patterns...";
    }, 2000);

    setTimeout(() => {
        livenessStatus.className = "status-item verified";
        livenessStatus.innerText = "Live Human Verified // Anti-Spoof Passed";
        successStatus.className = "status-item loading";
        successStatus.innerText = "Synchronizing node handshake keys...";
    }, 4500);

    setTimeout(() => {
        successStatus.className = "status-item verified";
        successStatus.innerText = "Biometric Handshake Successful";
        
        // Unlock button flow
        nextBtn.classList.remove('disabled');
        nextBtn.removeAttribute('disabled');
        
        // Generate dynamic mock hash key sets for current user instance session
        document.getElementById('walletAddr').innerText = "Wallet: 0x" + Math.random().toString(16).substr(2, 8) + "...88F2";
    }, 6500);
}

// ==========================================
// 3. VOTING OPERATIONAL HANDLERS
// ==========================================
function castVoteFor(candidateName) {
    // Generate secure cryptographic block transaction verification tokens
    const generatedHash = "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join("");
    
    document.getElementById('receiptCandidate').innerText = candidateName;
    document.getElementById('txHash').innerText = generatedHash;
    
    navigateTo('screenConfirmation');
}

// Simple internal interface dashboard timer clock countdown mechanisms
function startDashboardTimer() {
    let duration = 60 * 60; // 60 minutes
    const display = document.getElementById('countdownTimer');
    setInterval(() => {
        let minutes = parseInt(duration / 60, 10);
        let seconds = parseInt(duration % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.innerText = minutes + ":" + seconds;
        if (--duration < 0) duration = 0;
    }, 1000);
}

// ==========================================
// 4. TECH-BACKGROUND PARTICLE GRID ENGINE
// ==========================================
function initParticleGrid() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    let points = [];
    const maxPoints = 45;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    for(let i=0; i<maxPoints; i++) {
        points.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        });
    }

    function animate() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.04)';

        points.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if(p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
            ctx.fill();

            points.forEach(p2 => {
                const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if(dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Trigger standard initialization routines upon complete viewport parsing bounds
window.onload = () => {
    initParticleGrid();
    startDashboardTimer();
};
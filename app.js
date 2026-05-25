// ConnectX Application State Management & UI Controller

// 1. Initial State Data & CRM Mock Database
const state = {
    user: {
        name: "Arjun Mehta",
        title: "Chief Architect & Co-Founder",
        company: "Kryzen Robotics",
        bio: "Designing next-generation glassmorphic hardware dashboards, edge AI pipelines, and premium spatial networking systems based out of Bengaluru.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
        xp: 2820,
        level: 9,
        streak: 12,
        primaryTheme: "var(--grad-card-1)",
        fontFamily: "'Outfit', sans-serif",
        glowEnabled: true,
        integrations: {
            linkedin: "https://linkedin.com/in/arjunmehta",
            twitter: "https://twitter.com/arjunmehta",
            calendly: "https://calendly.com/arjunmehta",
            stripe: "https://stripe.com/pay/arjunmehta"
        }
    },
    
    // Core Contacts Database for CRM & Chat threads
    contacts: [
        {
            id: "priya_sharma",
            name: "Priya Sharma",
            role: "VP of Engineering at Jio Platforms",
            company: "Jio Platforms",
            email: "priya.sharma@jio.in",
            phone: "+91 98200 98200",
            location: "Mumbai, India",
            avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100",
            tag: "client",
            starred: true,
            meetingNotes: "Met at India Mobile Congress (IMC). Extremely interested in our glassmorphism visual interface layers for their JioGlass AR projects. Let's sync up.",
            reminderDate: "2026-05-28",
            verified: true,
            chatHistory: [
                { sender: "received", text: "Hey Arjun! Loved your co-founding pitch at the IMC conference. The ConnectX digital card design represents a premium shift in branding.", time: "11:15 AM" },
                { sender: "sent", text: "Thank you Priya! We put a massive focus on visual tokens and custom HSL gradients. Jio's upcoming AR frameworks look spectacular.", time: "11:22 AM" },
                { sender: "received", text: "Let's setup a call to evaluate how we can map your customized layout designs to our SDK components. Monday next week?", time: "11:25 AM" }
            ],
            quickReplies: [
                "Monday morning works perfectly! Let's schedule it.",
                "Sounds great, let me share my Calendly link.",
                "Sending over our full visual design tokens spec."
            ]
        },
        {
            id: "rohan_verma",
            name: "Rohan Verma",
            role: "General Partner at Elevation Capital",
            company: "Elevation Capital",
            email: "rohan@elevation.vc",
            phone: "+91 91112 34567",
            location: "Bengaluru, India",
            avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
            tag: "investor",
            starred: true,
            meetingNotes: "Connected during Bengaluru Tech Summit startup pitch. Interested in leading our pre-seed round. Eager to check visual architecture specs and roadmap.",
            reminderDate: "2026-05-29",
            verified: true,
            chatHistory: [
                { sender: "received", text: "Arjun, send over your detailed developer blueprint and interactive prototype links. My investment partners want a look.", time: "Yesterday" },
                { sender: "sent", text: "Sure thing Rohan, compiling the full technical details and architecture schemas right now.", time: "Yesterday" }
            ],
            quickReplies: [
                "Perfect! Sending the architecture plans and specs.",
                "Here is the interactive prototype workspace link.",
                "Let's schedule a Zoom call to walk through the metrics."
            ]
        },
        {
            id: "ananya_iyer",
            name: "Ananya Iyer",
            role: "Talent Acquisition Head at Zerodha",
            company: "Zerodha",
            email: "ananya.iyer@zerodha.tech",
            phone: "+91 80234 56789",
            location: "Bengaluru, India",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
            tag: "recruiter",
            starred: false,
            meetingNotes: "Met at a FinTech Hackathon in Namma Metro office. Discussed reactive micro-interactions, canvas rendering optimization, and CSS grid alignments.",
            reminderDate: "2026-06-05",
            verified: false,
            chatHistory: [
                { sender: "sent", text: "Hey Ananya, let me know when you review the premium glassmorphic UI design tokens.", time: "2 days ago" },
                { sender: "received", text: "They look incredibly clean, Arjun! The shadow depths and corner radii variables are spot on. Let's collaborate.", time: "2 days ago" }
            ],
            quickReplies: [
                "Awesome! Would love to collaborate on a Figma plugin.",
                "Let's sync up on Discord sometime this week.",
                "I've added the dark/light mode color tokens to the CSS."
            ]
        }
    ],

    // Ephemeral scans stored locally
    scannedCards: [],
    
    // Active thread for chat
    activeChatThreadId: "priya_sharma",
    
    // Current filter states
    crmFilterFolder: "all",
    
    // Pre-loaded OCR cards to select
    ocrCards: [
        {
            name: "Karan Johar",
            title: "Lead AI Engineer",
            company: "Ola Electric",
            email: "karan.johar@olaelectric.in",
            phone: "+91 99988 77766",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100"
        },
        {
            name: "Priya Sharma", // Triggers duplicate detection
            title: "VP of Engineering",
            company: "Jio Platforms",
            email: "priya.sharma@jio.in",
            phone: "+91 98200 98200",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
        }
    ]
};

// 2. DOM Initialization & Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    generateBackgroundParticles();
    initNavigation();
    initFormInputs();
    updateLiveCardPreview();
    renderCRMContacts();
    renderChatThreads();
    renderChatMessages();
});

// 3. Floating Glassmorphic Particle Engine
function generateBackgroundParticles() {
    const container = document.getElementById("bg-particles");
    if (!container) return;
    
    container.innerHTML = "";
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        
        // Random dimensions and timing metrics
        const size = Math.random() * 20 + 8;
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 20 + 15;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        // Dynamic cyan and purple gradient variance
        if (Math.random() > 0.5) {
            particle.style.background = "var(--color-violet)";
            particle.style.boxShadow = "var(--glow-violet)";
        } else {
            particle.style.background = "var(--color-cyan)";
            particle.style.boxShadow = "var(--glow-cyan)";
        }
        
        container.appendChild(particle);
    }
}

// 4. Authentication & Onboarding Simulation
let biometricScanStage = 0;

function simulateBiometricScan() {
    const status = document.getElementById("biometric-status");
    const trigger = document.getElementById("biometric-trigger");
    if (!status || !trigger) return;

    if (biometricScanStage === 0) {
        biometricScanStage = 1;
        status.innerText = "Analyzing neural fingerprint signature...";
        status.style.color = "var(--color-cyan)";
        trigger.style.borderColor = "var(--color-cyan)";
        trigger.style.boxShadow = "var(--glow-cyan)";
        
        setTimeout(() => {
            biometricScanStage = 2;
            status.innerText = "Security Handshake Authenticated! Decrypting profile...";
            status.style.color = "var(--color-emerald)";
            trigger.style.borderColor = "var(--color-emerald)";
            trigger.style.boxShadow = "var(--glow-emerald)";
            trigger.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--color-emerald);"></i>';
            
            setTimeout(() => {
                completeOnboarding();
            }, 1000);
        }, 1800);
    }
}

function completeOnboarding() {
    const screen = document.getElementById("onboarding-screen");
    if (screen) {
        screen.classList.add("hidden");
    }
    
    // Welcome Notification trigger
    showToast("Workspace Unlocked", "Welcome back, Alex! ConnectX core framework loaded. (+50 ConnectRank XP)");
    addConnectRankXP(50);
}

// 5. App Navigation & Tab Controller
function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetView = item.getAttribute("data-view");
            switchView(targetView);
            
            // Remove active classes
            navItems.forEach(el => el.classList.remove("active"));
            item.classList.add("active");
        });
    });
}

function switchView(viewId) {
    const views = document.querySelectorAll(".app-view");
    views.forEach(view => {
        view.classList.remove("active-view");
    });
    
    const activeView = document.getElementById(`view-${viewId}`);
    if (activeView) {
        activeView.classList.add("active-view");
    }
    
    // Update Topbar Page Title
    const titleMap = {
        dashboard: "Dashboard Overview",
        builder: "Custom Digital Card Builder",
        share: "Dynamic QR & Smart Share Module",
        scanner: "AI-Powered Business Card Scanner",
        crm: "Interactive Contacts CRM",
        messages: "End-to-End Encrypted Chat",
        feed: "Networking Feed & Discovery Section"
    };
    
    document.getElementById("current-section-title").innerText = titleMap[viewId] || "ConnectX App";
    
    // Specific logic setups when opening views
    if (viewId === "share") {
        triggerBluetoothDiscoveryScan();
    }
}

// 6. Digital Card Builder Input bindings and Real-Time rendering
function initFormInputs() {
    // Populate form fields with core state
    document.getElementById("builder-input-name").value = state.user.name;
    document.getElementById("builder-input-title").value = state.user.title;
    document.getElementById("builder-input-company").value = state.user.company;
    document.getElementById("builder-input-bio").value = state.user.bio;
}

function updateLiveCardPreview() {
    const name = document.getElementById("builder-input-name").value || "Your Name";
    const title = document.getElementById("builder-input-title").value || "Professional Title";
    const company = document.getElementById("builder-input-company").value || "Company Name";
    const bio = document.getElementById("builder-input-bio").value || "";
    
    // Update State User values
    state.user.name = name;
    state.user.title = title;
    state.user.company = company;
    state.user.bio = bio;
    
    // Update live previews inside DOM elements
    // Phone mockup preview elements
    document.getElementById("phone-name-preview").innerText = name;
    document.getElementById("phone-designation-preview").innerText = `${title} &bull; ${company}`;
    document.getElementById("phone-bio-preview").innerText = bio;
    document.getElementById("phone-logo-preview").innerText = company.split(" ")[0].toUpperCase();
    
    // Dashboard card mockup preview elements
    document.getElementById("dash-card-name").innerText = name;
    document.getElementById("dash-card-designation").innerText = `${title} &bull; ${company}`;
    document.getElementById("dash-card-logo").innerText = company.split(" ")[0].toUpperCase();
}

function switchBuilderTab(tabId) {
    const tabs = document.querySelectorAll(".builder-tab");
    tabs.forEach(t => t.classList.remove("active"));
    
    // Hide all panes
    const panes = document.querySelectorAll(".builder-tab-pane");
    panes.forEach(p => p.style.display = "none");
    
    // Set active
    event.currentTarget.classList.add("active");
    document.getElementById(`builder-tab-${tabId}`).style.display = "block";
}

function selectCardTheme(boxElement) {
    const gradient = boxElement.getAttribute("data-gradient");
    state.user.primaryTheme = gradient;
    
    // Remove active from all theme selectors
    document.querySelectorAll(".theme-option-box").forEach(el => el.classList.remove("active"));
    boxElement.classList.add("active");
    
    // Apply styling gradient dynamically with animations
    const cardMock = document.getElementById("phone-card-preview");
    const dashMock = document.getElementById("dashboard-personal-card-mockup");
    
    if (cardMock) cardMock.style.background = gradient;
    if (dashMock) dashMock.style.background = gradient;
}

function changeCardFont(fontFamily) {
    let fontValue = "'Outfit', sans-serif";
    if (fontFamily === "Inter") {
        fontValue = "'Inter', sans-serif";
    }
    state.user.fontFamily = fontValue;
    
    const cardMock = document.getElementById("phone-card-preview");
    const dashMock = document.getElementById("dashboard-personal-card-mockup");
    
    if (cardMock) cardMock.style.fontFamily = fontValue;
    if (dashMock) dashMock.style.fontFamily = fontValue;
}

function toggleCardGlowEffect(enabled) {
    state.user.glowEnabled = enabled;
    const cardMock = document.getElementById("phone-card-preview");
    const dashMock = document.getElementById("dashboard-personal-card-mockup");
    
    if (enabled) {
        if (cardMock) cardMock.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.4), var(--glow-cyan)";
        if (dashMock) dashMock.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.4), var(--glow-cyan)";
    } else {
        if (cardMock) cardMock.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.4)";
        if (dashMock) dashMock.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.4)";
    }
}

function saveCardConfiguration() {
    showToast("Profile Published", "Your premium digital business profile is now active on the ConnectX node registry! (+150 XP)");
    addConnectRankXP(150);
}

// 7. Dynamic Sharing & Bluetooth Radar Simulator
let radarScanInterval = null;
let detectedDevices = [];

function triggerBluetoothDiscoveryScan() {
    const radar = document.getElementById("radar-screen");
    const status = document.getElementById("radar-status");
    if (!radar || !status) return;
    
    // Clean old detected devices
    document.querySelectorAll(".radar-detected-dot").forEach(d => d.remove());
    detectedDevices = [];
    status.innerText = "Active Nearby Scan: Transmitting encrypted P2P handshake...";
    
    // Simulate detecting 3 nearby users in event room with staggered intervals
    const nearbyMock = [
        { name: "Devon Lane", title: "TechForge Founder", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100", top: 25, left: 30, xpReward: 100 },
        { name: "Sarah Jenkins", title: "Tech Recruiter at Stripe", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100", top: 60, left: 75, xpReward: 50 },
        { name: "Kendra Brooks", title: "Lead Designer at Spotify", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100", top: 15, left: 70, xpReward: 120 }
    ];
    
    nearbyMock.forEach((device, index) => {
        setTimeout(() => {
            const dot = document.createElement("div");
            dot.className = "radar-detected-dot";
            dot.style.top = `${device.top}%`;
            dot.style.left = `${device.left}%`;
            dot.style.backgroundImage = `url(${device.avatar})`;
            dot.setAttribute("data-tooltip", `${device.name} &bull; ${device.title}`);
            
            // Connect listener on dot click
            dot.addEventListener("click", () => {
                connectWithRadarDevice(device);
            });
            
            radar.appendChild(dot);
            
            // Trigger lightweight notification sound mockup
            showToast("Device Detected", `Discovered ${device.name} nearby! Click dot to import profile.`);
        }, (index + 1) * 2000);
    });
}

function connectWithRadarDevice(device) {
    // Check if duplicate
    const exists = state.contacts.find(c => c.name === device.name);
    if (exists) {
        showToast("Already Connected", `You are already connected with ${device.name}. Check your CRM.`);
        return;
    }
    
    // Add to state CRM database
    const newContact = {
        id: device.name.toLowerCase().replace(" ", "_"),
        name: device.name,
        role: device.title,
        company: device.title.split(" at ")[1] || "TechForge",
        email: `${device.name.toLowerCase().split(" ")[0]}@connectx.pro`,
        phone: "+1 555-908-1122",
        location: "Event Conference Center",
        avatar: device.avatar,
        tag: "client",
        starred: false,
        meetingNotes: `Met offline via Bluetooth Nearby Discovery at event hall. Profile exchanged instantly.`,
        chatHistory: [],
        quickReplies: ["Hey! Great meeting you on the radar.", "Let's stay in touch."]
    };
    
    state.contacts.push(newContact);
    renderCRMContacts();
    renderChatThreads();
    
    showToast("Profile Exchanged! ✅", `Successfully exchanged digital cards with ${device.name}. (+100 ConnectRank XP)`);
    addConnectRankXP(100);
}

function simulateNFCTapHandshake() {
    const icon = document.getElementById("nfc-icon");
    const status = document.getElementById("nfc-status");
    if (!icon || !status) return;
    
    icon.classList.add("tapping");
    status.innerText = "Aligning dual NFC antennas... Beaming card url...";
    status.style.color = "var(--color-cyan)";
    
    setTimeout(() => {
        icon.classList.remove("tapping");
        status.innerText = "NFC Handshake Protocol complete! Profile saved. ✅";
        status.style.color = "var(--color-emerald)";
        
        showToast("NFC Shared", "Transmitted your premium digital profile via NFC card tap! (+100 XP)");
        addConnectRankXP(100);
        
        setTimeout(() => {
            status.innerText = "Tap here to simulate NFC beam with target professional";
            status.style.color = "var(--color-violet)";
        }, 3000);
    }, 2000);
}

function copySmartShareLink() {
    navigator.clipboard.writeText("https://cnx.card/alexmercer");
    showToast("Link Copied", "Mini-Profile web URL copied to clipboard successfully!");
}

function downloadDynamicQRSvg() {
    showToast("QR Downloaded", "High-resolution vector SVG package downloaded to local storage!");
}

// 8. AI Card Scanner & OCR Extraction logic
let activeScanningFile = null;

function triggerCardScanUpload() {
    document.getElementById("ocr-card-uploader").click();
}

function handleMockCardUpload(input) {
    const file = input.files[0];
    if (!file) return;
    
    const viewport = document.getElementById("scanner-viewport");
    const previewImg = document.getElementById("mock-uploaded-card-img");
    const uploadTrigger = document.getElementById("scan-trigger-area");
    const laser = document.getElementById("scanner-laser");
    
    if (!viewport || !previewImg || !uploadTrigger || !laser) return;
    
    // Set file image source
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        previewImg.style.display = "block";
        uploadTrigger.style.display = "none";
        laser.style.display = "block";
        
        // Trigger automated simulated OCR process
        runCardLaserOCR();
    };
    reader.readAsDataURL(file);
}

function runCardLaserOCR() {
    const laser = document.getElementById("scanner-laser");
    const nameInput = document.getElementById("ocr-out-name");
    const titleInput = document.getElementById("ocr-out-title");
    const companyInput = document.getElementById("ocr-out-company");
    const emailInput = document.getElementById("ocr-out-email");
    const phoneInput = document.getElementById("ocr-out-phone");
    const warning = document.getElementById("ocr-duplicate-warning");
    
    if (!laser) return;
    
    showToast("OCR Parsing Active", "Google ML Kit scanning text layouts...");
    
    setTimeout(() => {
        // Stop scanning beam
        laser.style.display = "none";
        
        // Randomly select one of the OCR templates to populate
        const selectMock = state.ocrCards[Math.floor(Math.random() * state.ocrCards.length)];
        
        // Inject values
        nameInput.value = selectMock.name;
        titleInput.value = selectMock.title;
        companyInput.value = selectMock.company;
        emailInput.value = selectMock.email;
        phoneInput.value = selectMock.phone;
        
        // Check duplication (Sarah Jenkins triggers duplicates)
        if (selectMock.name === "Sarah Jenkins") {
            warning.style.display = "flex";
        } else {
            warning.style.display = "none";
        }
        
        showToast("Scan Complete! 📊", "AI Extraction structured fields mapped successfully. Review inputs.");
    }, 2500);
}

function saveSCannedContactToCRM() {
    const name = document.getElementById("ocr-out-name").value;
    const title = document.getElementById("ocr-out-title").value;
    const company = document.getElementById("ocr-out-company").value;
    const email = document.getElementById("ocr-out-email").value;
    const phone = document.getElementById("ocr-out-phone").value;
    const tag = document.getElementById("ocr-out-tag").value;
    
    if (!name || !email) {
        showToast("Error", "OCR extraction fields are empty. Upload a physical card first.");
        return;
    }
    
    // Add to core database list
    const newContact = {
        id: name.toLowerCase().replace(" ", "_"),
        name: name,
        role: `${title} at ${company}`,
        company: company,
        email: email,
        phone: phone,
        location: "Scanned Business Card",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
        tag: tag,
        starred: false,
        meetingNotes: `Extracted from physical paper card using ConnectX AI OCR scanner pipeline.`,
        chatHistory: [],
        quickReplies: ["Hello! Connecting after exchanging paper business cards.", "Let's stay connected."]
    };
    
    state.contacts.push(newContact);
    
    // Clear out UI inputs
    document.getElementById("ocr-out-name").value = "";
    document.getElementById("ocr-out-title").value = "";
    document.getElementById("ocr-out-company").value = "";
    document.getElementById("ocr-out-email").value = "";
    document.getElementById("ocr-out-phone").value = "";
    document.getElementById("mock-uploaded-card-img").style.display = "none";
    document.getElementById("scan-trigger-area").style.display = "flex";
    document.getElementById("ocr-duplicate-warning").style.display = "none";
    
    // Refresh directories
    renderCRMContacts();
    renderChatThreads();
    
    showToast("Contact Saved ✅", `Successfully saved ${name} inside your CRM. (+80 ConnectRank XP)`);
    addConnectRankXP(80);
}

// 9. CRM Directory Renderer
function renderCRMContacts() {
    const grid = document.getElementById("crm-directory-grid");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    // Apply filters
    let filtered = state.contacts;
    if (state.crmFilterFolder !== "all") {
        if (state.crmFilterFolder === "starred") {
            filtered = state.contacts.filter(c => c.starred);
        } else {
            filtered = state.contacts.filter(c => c.tag === state.crmFilterFolder);
        }
    }
    
    // Render dynamic cards
    filtered.forEach(contact => {
        const item = document.createElement("div");
        item.className = "glass-card contact-card-item";
        
        item.innerHTML = `
            <div class="contact-card-top">
                <img src="${contact.avatar}" class="contact-card-avatar" alt="Avatar">
                <div class="contact-card-details">
                    <div class="contact-card-name">${contact.name}</div>
                    <div class="contact-card-role">${contact.role}</div>
                </div>
                <button class="star-btn ${contact.starred ? 'starred' : ''}" onclick="toggleStarContact('${contact.id}')">
                    <i class="fa-${contact.starred ? 'solid' : 'regular'} fa-star"></i>
                </button>
            </div>
            
            <div class="crm-interactive-details">
                <div class="crm-detail-row">
                    <i class="fa-solid fa-envelope"></i>
                    <span>${contact.email}</span>
                </div>
                <div class="crm-detail-row">
                    <i class="fa-solid fa-phone"></i>
                    <span>${contact.phone}</span>
                </div>
                <div class="crm-detail-row">
                    <i class="fa-solid fa-map-pin"></i>
                    <span>${contact.location}</span>
                </div>
            </div>
            
            <div style="margin-top: 10px;">
                <label class="input-label" style="font-size: 11px;">Inline Meeting Notes</label>
                <textarea class="input-field" style="font-size: 12px; padding: 8px 12px; background: rgba(0,0,0,0.02); resize: none;" rows="2" onchange="saveContactNotes('${contact.id}', this.value)">${contact.meetingNotes || ''}</textarea>
            </div>

            <div style="margin-top: 10px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 8px; align-items: center;">
                <div class="input-group" style="margin-bottom: 0;">
                    <input class="input-field" type="date" value="${contact.reminderDate || ''}" style="font-size: 11px; padding: 6px;" onchange="saveContactReminder('${contact.id}', this.value)">
                </div>
                <span style="font-size: 10px; color: #9CA3AF; text-align: right;">Set Follow-up alert</span>
            </div>

            <div class="contact-card-actions">
                <button class="card-action-btn" onclick="openChatWithContact('${contact.id}')" style="font-size: 12px; color: var(--color-cyan); background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-comment"></i> Secure Chat
                </button>
                <button class="card-action-btn" onclick="downloadVcfFile('${contact.id}')" style="font-size: 12px; color: var(--color-emerald); background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-file-arrow-down"></i> vCard
                </button>
            </div>
        `;
        grid.appendChild(item);
    });
    
    // Refresh folder item counts
    updateCRMPaneCounts();
}

function updateCRMPaneCounts() {
    document.getElementById("crm-count-all").innerText = state.contacts.length;
    document.getElementById("crm-count-starred").innerText = state.contacts.filter(c => c.starred).length;
    document.getElementById("crm-count-client").innerText = state.contacts.filter(c => c.tag === "client").length;
    document.getElementById("crm-count-recruiter").innerText = state.contacts.filter(c => c.tag === "recruiter").length;
    document.getElementById("crm-count-investor").innerText = state.contacts.filter(c => c.tag === "investor").length;
}

function filterCRMByFolder(folderId) {
    state.crmFilterFolder = folderId;
    
    // Toggle active state
    document.querySelectorAll(".crm-filter-item").forEach(el => el.classList.remove("active"));
    const activeItem = document.querySelector(`.crm-filter-item[data-folder="${folderId}"]`);
    if (activeItem) activeItem.classList.add("active");
    
    renderCRMContacts();
}

function filterCRMSearch() {
    const query = document.getElementById("crm-search-bar").value.toLowerCase();
    const cards = document.querySelectorAll(".contact-card-item");
    
    cards.forEach((card, index) => {
        const name = card.querySelector(".contact-card-name").innerText.toLowerCase();
        const role = card.querySelector(".contact-card-role").innerText.toLowerCase();
        
        if (name.includes(query) || role.includes(query)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

function toggleStarContact(contactId) {
    const contact = state.contacts.find(c => c.id === contactId);
    if (contact) {
        contact.starred = !contact.starred;
        renderCRMContacts();
        showToast(contact.starred ? "Contact Starred ⭐" : "Star Removed", `${contact.name} updated inside CRM dashboard.`);
    }
}

function saveContactNotes(contactId, text) {
    const contact = state.contacts.find(c => c.id === contactId);
    if (contact) {
        contact.meetingNotes = text;
        showToast("Notes Updated", `Saved inline notes for ${contact.name}.`);
    }
}

function saveContactReminder(contactId, date) {
    const contact = state.contacts.find(c => c.id === contactId);
    if (contact) {
        contact.reminderDate = date;
        showToast("Follow-up Scheduled", `Push reminder created for ${contact.name} on ${date}.`);
    }
}

function openChatWithContact(contactId) {
    state.activeChatThreadId = contactId;
    switchView("messages");
    
    // Highlight sidebar chat link
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
    const chatNavItem = document.querySelector('.nav-item[data-view="messages"]');
    if (chatNavItem) chatNavItem.classList.add("active");
    
    renderChatThreads();
    renderChatMessages();
}

function downloadVcfFile(contactId) {
    const contact = state.contacts.find(c => c.id === contactId);
    if (!contact) return;
    
    // Construct valid raw vCard string format
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
ORG:${contact.company}
TITLE:${contact.role}
EMAIL;TYPE=PREF,INTERNET:${contact.email}
TEL;TYPE=CELL,VOICE:${contact.phone}
NOTE:${contact.meetingNotes || ''}
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `${contact.id}_contact.vcf`);
    a.click();
    
    showToast("vCard Generated", `Downloaded standard .vcf file for ${contact.name}.`);
}

// 10. E2E Secure Messenger Simulator
function renderChatThreads() {
    const container = document.getElementById("chat-threads-container");
    if (!container) return;
    
    container.innerHTML = "";
    
    state.contacts.forEach(contact => {
        const lastMsg = contact.chatHistory.length > 0 
            ? contact.chatHistory[contact.chatHistory.length - 1].text 
            : "Direct encrypted connection channel open.";
            
        const thread = document.createElement("div");
        thread.className = `chat-session-item ${contact.id === state.activeChatThreadId ? 'active' : ''}`;
        
        thread.innerHTML = `
            <img src="${contact.avatar}" class="conn-avatar" alt="Avatar">
            <div style="flex: 1; overflow: hidden;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
                    <span style="font-weight: 600; font-size: 13px; color: #FFF;">${contact.name}</span>
                    <span style="font-size: 9px; color: #6B7280;">10:32 AM</span>
                </div>
                <div style="font-size: 11px; color: #9CA3AF; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;">${lastMsg}</div>
            </div>
        `;
        
        thread.addEventListener("click", () => {
            state.activeChatThreadId = contact.id;
            document.querySelectorAll(".chat-session-item").forEach(el => el.classList.remove("active"));
            thread.classList.add("active");
            renderChatMessages();
        });
        
        container.appendChild(thread);
    });
}

function renderChatMessages() {
    const box = document.getElementById("chat-messages-box");
    const active = state.contacts.find(c => c.id === state.activeChatThreadId);
    
    if (!box || !active) return;
    
    // Header binding
    document.getElementById("chat-recipient-avatar").src = active.avatar;
    document.getElementById("chat-recipient-name").innerText = active.name;
    document.getElementById("chat-recipient-verified").style.display = active.verified ? "inline-block" : "none";
    
    box.innerHTML = "";
    
    // Populate chat balloons
    active.chatHistory.forEach(msg => {
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble chat-bubble-${msg.sender}`;
        
        bubble.innerHTML = `
            <div>${msg.text}</div>
            <span class="chat-time">${msg.time}</span>
        `;
        
        box.appendChild(bubble);
    });
    
    // Add special Voice Note Mockup for premium touch in Marcus Thread
    if (active.id === "marcus_sterling") {
        const voiceBubble = document.createElement("div");
        voiceBubble.className = "chat-bubble chat-bubble-received";
        voiceBubble.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <i class="fa-solid fa-play" style="color: var(--color-cyan); cursor: pointer;"></i>
                <div class="voice-note-ui">
                    <div class="voice-waveform">
                        <div class="wave-bar" style="height: 60%;"></div>
                        <div class="wave-bar" style="height: 80%;"></div>
                        <div class="wave-bar" style="height: 40%;"></div>
                        <div class="wave-bar" style="height: 90%;"></div>
                        <div class="wave-bar" style="height: 50%;"></div>
                        <div class="wave-bar" style="height: 70%;"></div>
                        <div class="wave-bar" style="height: 30%;"></div>
                    </div>
                    <span style="font-size: 9px; color: #9CA3AF;">0:14</span>
                </div>
            </div>
            <span class="chat-time">Yesterday</span>
        `;
        box.appendChild(voiceBubble);
    }
    
    // Auto-scroll chat pane to bottom
    box.scrollTop = box.scrollHeight;
    
    // Bind context-specific dynamic Quick Replies
    renderChatQuickReplies(active);
}

function renderChatQuickReplies(contact) {
    const wrapper = document.getElementById("chat-quick-reply-wrapper");
    if (!wrapper) return;
    
    wrapper.innerHTML = "";
    
    if (contact.quickReplies) {
        contact.quickReplies.forEach(reply => {
            const pill = document.createElement("div");
            pill.className = "quick-reply-pill";
            pill.innerText = reply;
            
            pill.addEventListener("click", () => {
                sendChatMessageFromInput(reply);
            });
            
            wrapper.appendChild(pill);
        });
    }
}

function handleChatInputKeyDown(event) {
    if (event.key === "Enter") {
        const input = document.getElementById("chat-text-input");
        const val = input.value.trim();
        if (val) {
            sendChatMessageFromInput(val);
            input.value = "";
        }
    }
}

function sendCustomChatMessage() {
    const input = document.getElementById("chat-text-input");
    const val = input.value.trim();
    if (val) {
        sendChatMessageFromInput(val);
        input.value = "";
    }
}

function sendChatMessageFromInput(textVal) {
    const contact = state.contacts.find(c => c.id === state.activeChatThreadId);
    if (!contact) return;
    
    // Insert sent balloon
    const date = new Date();
    const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    contact.chatHistory.push({
        sender: "sent",
        text: textVal,
        time: timeStr
    });
    
    renderChatMessages();
    renderChatThreads();
    
    // Trigger simulated response from other professional after short interval
    setTimeout(() => {
        let replyMsg = "Thanks! Got your message on my secure feed. Let's touch base later today.";
        if (contact.id === "sarah_jenkins") {
            replyMsg = "Perfect! I've sent you a Calendly invite directly to sync our schedules.";
        } else if (contact.id === "marcus_sterling") {
            replyMsg = "Excited to review the data models, Alex. Will connect you with my lead engineer.";
        }
        
        contact.chatHistory.push({
            sender: "received",
            text: replyMsg,
            time: timeStr
        });
        
        renderChatMessages();
        renderChatThreads();
        
        showToast("Secure Message", `Received response from ${contact.name}.`);
    }, 1500);
}

// 11. Feed Discovery likes & connection triggers
function triggerFeedLike(btn) {
    const icon = btn.querySelector("i");
    if (icon.classList.contains("fa-regular")) {
        icon.className = "fa-solid fa-heart";
        icon.style.color = "var(--color-rose)";
    } else {
        icon.className = "fa-regular fa-heart";
        icon.style.color = "";
    }
}

function triggerFeedConnect(name) {
    showToast("Request Sent", `Cryptographic connection request dispatched to ${name}!`);
}

// 12. Helper Utility Core Components
function addConnectRankXP(amount) {
    state.user.xp += amount;
    
    // Update Score pill
    const headerXP = document.getElementById("header-connectrank-score");
    if (headerXP) headerXP.innerText = `${state.user.xp.toLocaleString()} XP`;
    
    // Update dashboard visual progress items
    const dashBar = document.getElementById("dashboard-xp-bar");
    if (dashBar) {
        // Simple scaling formula: 3000 XP cap for Level 9
        const percentage = Math.min((state.user.xp / 3000) * 100, 100);
        dashBar.style.width = `${percentage}%`;
    }
}

function toggleThemeMode() {
    const body = document.body;
    const icon = document.getElementById("theme-toggle-icon");
    
    body.classList.toggle("light-mode");
    
    if (body.classList.contains("light-mode")) {
        icon.className = "fa-solid fa-sun";
        showToast("Aesthetic Change", "Switched layout to Premium Light Mode.");
    } else {
        icon.className = "fa-solid fa-moon";
        showToast("Aesthetic Change", "Switched layout to Space Obsidian Dark Mode.");
    }
}

// Global notification toast launcher
function showToast(title, description) {
    const toast = document.getElementById("connectx-toast");
    const tTitle = document.getElementById("toast-title");
    const tDesc = document.getElementById("toast-desc");
    
    if (!toast || !tTitle || !tDesc) return;
    
    tTitle.innerText = title;
    tDesc.innerText = description;
    
    toast.style.display = "flex";
    setTimeout(() => {
        toast.style.transform = "translateY(0)";
    }, 50);
    
    // Auto clear after 4.5 seconds
    setTimeout(() => {
        toast.style.transform = "translateY(50px)";
        setTimeout(() => {
            toast.style.display = "none";
        }, 400);
    }, 4500);
}

function showNotificationPanel() {
    showToast("System Alerts", "All ConnectX P2P node clusters are operating inside high-performance thresholds.");
}

/**
 * app.js - Main Application Logic
 * 
 * Handles the Business Discovery Tool, scroll animations, hero grid effect,
 * and dynamic DOM updates. Vanilla JS.
 */

// ==========================================================================
// DATA STRUCTURES
// ==========================================================================

const PROBLEMS_DATA = [
    {
        id: 'unanswered_calls',
        title: 'Unanswered Calls',
        icon: '📞',
        desc: 'Patient calls go unanswered, especially after hours and on weekends.',
        costMin: 800000,
        costMax: 2400000,
        costNote: 'Based on 30 missed after-hours inquiries per month at average conversion value of 80,000 UGX',
        solution: 'AI Phone & Receptionist Agent',
        solutionDesc: 'An intelligent voice agent that answers calls 24/7, books appointments, and answers FAQs automatically.',
        priceSetup: 1500000,
        priceMonthly: 300000,
        accent: 'green'
    },
    {
        id: 'no_shows',
        title: 'Appointment No-Shows',
        icon: '📅',
        desc: 'Patients miss appointments without enough notice to fill the slot.',
        costMin: 1200000,
        costMax: 3600000,
        costNote: 'Based on 15 missed appointments per month at average procedure value of 120,000 UGX',
        solution: 'Automated Reminder System',
        solutionDesc: 'WhatsApp and SMS workflow that confirms attendance and automatically reschedules drop-offs.',
        priceSetup: 1500000,
        priceMonthly: 200000,
        accent: 'violet'
    },
    {
        id: 'slow_intake',
        title: 'Slow Patient Intake',
        icon: '📋',
        desc: 'New patients fill paper forms on arrival, causing delays and queues.',
        costMin: 500000,
        costMax: 1500000,
        costNote: 'Based on 8 minutes per patient × 20 patients daily = 2.7 staff hours lost per day',
        solution: 'Digital Patient Onboarding',
        solutionDesc: 'Secure WhatsApp flow where patients submit details and medical history before they arrive.',
        priceSetup: 2000000,
        priceMonthly: 400000,
        accent: 'green'
    },
    {
        id: 'repetitive_questions',
        title: 'Repetitive Staff Questions',
        icon: '💬',
        desc: 'Staff spend hours answering the same questions about prices, services, hours.',
        costMin: 600000,
        costMax: 1800000,
        costNote: 'Based on 2 hours of staff time per day spent on non-billable administrative replies',
        solution: 'Omnichannel FAQ Bot',
        solutionDesc: 'A custom AI trained on your clinic\'s exact services and prices, responding instantly on WhatsApp and web.',
        priceSetup: 1500000,
        priceMonthly: 300000,
        accent: 'violet'
    },
    {
        id: 'disorganized_records',
        title: 'Disorganized Records',
        icon: '📁',
        desc: 'Patient history is on paper, Excel, or scattered across systems.',
        costMin: 1000000,
        costMax: 3000000,
        costNote: 'Based on lost revenue from untracked follow-ups and inefficient doctor handovers',
        solution: 'Centralized CRM Dashboard',
        solutionDesc: 'A secure, searchable database where all patient interactions and history are instantly accessible.',
        priceSetup: 3500000,
        priceMonthly: 500000,
        accent: 'green'
    },
    {
        id: 'slow_billing',
        title: 'Slow Quote & Billing Process',
        icon: '💸',
        desc: 'Generating invoices and quotes is done manually and takes too long.',
        costMin: 900000,
        costMax: 2500000,
        costNote: 'Based on delayed payment collections and human error in manual quote calculations',
        solution: 'Automated Billing Generation',
        solutionDesc: 'One-click invoice and quote generation connected directly to your patient records and pricing list.',
        priceSetup: 2000000,
        priceMonthly: 300000,
        accent: 'violet'
    }
];

const OTHER_PROBLEMS = [
    {
        id: 'unanswered_msgs',
        icon: '💬',
        title: 'Unanswered Customer Messages',
        desc: 'Customers message on WhatsApp or social media and wait hours for replies.',
        costMin: 400000,
        costMax: 1200000,
        costNote: 'Based on 20 missed inquiries/month at 60,000 UGX average transaction value',
        solution: 'AI WhatsApp & Web Inquiry Assistant',
        solutionDesc: 'Answers every customer question instantly — prices, services, availability — at any hour. Every lead captured automatically.',
        priceSetup: 1500000,
        priceMonthly: 300000,
        accent: 'green'
    },
    {
        id: 'no_website',
        icon: '🌐',
        title: 'No Professional Web Presence',
        desc: 'Customers referred to you cannot find information online.',
        costMin: 300000,
        costMax: 900000,
        costNote: 'Based on 5 lost referrals/month at average transaction of 120,000 UGX',
        solution: 'Professional Business Website',
        solutionDesc: 'Clean, mobile-first website with your services, location, WhatsApp button, and Google Maps integration.',
        priceSetup: 1800000,
        priceMonthly: 150000,
        accent: 'violet'
    },
    {
        id: 'manual_quotes',
        icon: '📄',
        title: 'Manual Quotations',
        desc: 'Writing proposals and quotes by hand takes hours per client.',
        costMin: 500000,
        costMax: 1500000,
        costNote: 'Based on 3 hours per quote × 8 quotes/month at 50,000 UGX/hour opportunity cost',
        solution: 'Automated Proposal Generator',
        solutionDesc: 'Fill in 6 fields. Get a complete professional proposal in 60 seconds. Copy and send.',
        priceSetup: 1800000,
        priceMonthly: 200000,
        accent: 'green'
    },
    {
        id: 'staff_management',
        icon: '👥',
        title: 'Manual Staff and Payroll Tracking',
        desc: 'Attendance and salary calculations done by hand every month.',
        costMin: 400000,
        costMax: 800000,
        costNote: 'Based on 8 hours/month of management time at 60,000 UGX/hour opportunity cost',
        solution: 'Staff Attendance & Payroll Dashboard',
        solutionDesc: 'Track daily attendance, calculate monthly pay automatically, generate payslips from your phone.',
        priceSetup: 2500000,
        priceMonthly: 350000,
        accent: 'violet'
    },
    {
        id: 'lost_leads',
        icon: '📉',
        title: 'Leads Not Followed Up',
        desc: 'People who inquired never got a follow-up and went elsewhere.',
        costMin: 600000,
        costMax: 2000000,
        costNote: 'Based on 10 lost leads/month at 100,000 UGX average deal value',
        solution: 'Automated Lead Follow-Up System',
        solutionDesc: 'Every inquiry automatically gets a follow-up message at 24 hours and 72 hours if no response.',
        priceSetup: 2000000,
        priceMonthly: 300000,
        accent: 'green'
    },
    {
        id: 'no_reviews',
        icon: '⭐',
        title: 'No System for Reviews or Referrals',
        desc: 'Happy customers leave without being asked to review or refer.',
        costMin: 300000,
        costMax: 1000000,
        costNote: 'Based on 3 lost referrals/month at average transaction value of 150,000 UGX',
        solution: 'Customer Feedback & Referral Tool',
        solutionDesc: 'Automatic post-transaction message asking for a Google review or a referral. Compounds your reputation.',
        priceSetup: 1200000,
        priceMonthly: 150000,
        accent: 'violet'
    }
];

// ==========================================================================
// STATE MANAGEMENT
// ==========================================================================

const appState = {
    selectedIndustry: null,
    selectedProblems: new Set(),
    currentDataSet: [] // Points to either PROBLEMS_DATA or OTHER_PROBLEMS
};

// ==========================================================================
// INIT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initHeroGrid();
    initDiscoveryTool();
    initContactForm();
    initAnimations();
    initMobileMenu();
});

// ==========================================================================
// HERO GRID ANIMATION
// ==========================================================================

function initHeroGrid() {
    const canvas = document.getElementById('hero-grid');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let mouse = { x: -1000, y: -1000 };
    
    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    
    document.querySelector('.hero-section')?.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    document.querySelector('.hero-section')?.addEventListener('mouseleave', () => {
        mouse = { x: -1000, y: -1000 };
    });

    const SPACING = 32;
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const cols = Math.ceil(canvas.width / SPACING) + 1;
        const rows = Math.ceil(canvas.height / SPACING) + 1;
        
        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                const x = i * SPACING;
                const y = j * SPACING;
                const dist = Math.hypot(x - mouse.x, y - mouse.y);
                const maxDist = 120;
                const influence = Math.max(0, 1 - dist / maxDist);
                const size = 1 + influence * 2.5;
                const alpha = 0.15 + influence * 0.5;
                
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 196, 140, ${alpha})`;
                ctx.fill();
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}

// ==========================================================================
// DISCOVERY TOOL LOGIC
// ==========================================================================

function initDiscoveryTool() {
    const industryCards = document.querySelectorAll('.industry-card');
    const btnSeeSolutions = document.getElementById('btnSeeSolutions');
    const btnReset = document.getElementById('btnReset');
    
    // 1. INDUSTRY SELECTION (STEP 0)
    industryCards.forEach(card => {
        card.addEventListener('click', () => {
            const ind = card.dataset.industry;
            if (ind === 'healthcare' || ind === 'other') {
                appState.selectedIndustry = ind;
                card.classList.add('selected');
                
                // Select proper dataset based on industry
                if (ind === 'healthcare') {
                    appState.currentDataSet = PROBLEMS_DATA;
                    document.getElementById('step1Title').textContent = "Tell us about your operations";
                    document.getElementById('step1Subtitle').textContent = "Select every situation that applies to your facility.";
                } else if (ind === 'other') {
                    appState.currentDataSet = OTHER_PROBLEMS;
                    document.getElementById('step1Title').textContent = "Tell us about your business operations";
                    document.getElementById('step1Subtitle').textContent = "Select every situation that sounds familiar.";
                }

                setTimeout(() => {
                    transitionStep('step0', 'step1');
                    renderProblemGrid();
                }, 400);
            }
        });
    });

    // 2. SOLUTIONS CTA
    btnSeeSolutions.addEventListener('click', () => {
        if (appState.selectedProblems.size > 0) {
            transitionStep('step1', 'loadingState');
            setTimeout(() => {
                transitionStep('loadingState', 'step2');
                renderResults();
            }, 1500);
        }
    });

    // 3. RESET FLOW
    btnReset.addEventListener('click', () => {
        appState.selectedIndustry = null;
        appState.selectedProblems.clear();
        appState.currentDataSet = [];
        
        document.querySelectorAll('.industry-card').forEach(c => c.classList.remove('selected'));
        btnSeeSolutions.classList.add('disabled');
        btnSeeSolutions.disabled = true;
        
        transitionStep('step2', 'step0');
    });
}

function transitionStep(hideId, showId) {
    document.getElementById(hideId).classList.remove('active');
    setTimeout(() => {
        document.getElementById(showId).classList.add('active');
    }, 50);
}

function renderProblemGrid() {
    const grid = document.getElementById('problemGrid');
    grid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    appState.currentDataSet.forEach(prob => {
        const card = document.createElement('div');
        card.className = 'problem-card';
        card.dataset.id = prob.id;
        
        card.innerHTML = `
            <span class="p-icon">${prob.icon}</span>
            <h4 class="p-title">${prob.title}</h4>
            <p class="p-desc">${prob.desc}</p>
        `;

        card.addEventListener('click', () => {
            const isSelected = appState.selectedProblems.has(prob.id);
            
            if (isSelected) {
                appState.selectedProblems.delete(prob.id);
                card.classList.remove('selected');
            } else {
                appState.selectedProblems.add(prob.id);
                card.classList.add('selected');
            }
            
            const btn = document.getElementById('btnSeeSolutions');
            if (appState.selectedProblems.size > 0) {
                btn.classList.remove('disabled');
                btn.disabled = false;
            } else {
                btn.classList.add('disabled');
                btn.disabled = true;
            }
        });
        fragment.appendChild(card);
    });
    grid.appendChild(fragment);
}

function renderResults() {
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = '';
    
    let totalLossMin = 0;
    let totalLossMax = 0;
    let totalSetup = 0;
    let totalMonthly = 0;

    const selectedData = appState.currentDataSet.filter(p => appState.selectedProblems.has(p.id));
    document.getElementById('gapCount').textContent = selectedData.length;

    selectedData.forEach((prob, index) => {
        totalLossMin += prob.costMin;
        totalLossMax += prob.costMax;
        totalSetup += prob.priceSetup;
        totalMonthly += prob.priceMonthly;

        const card = document.createElement('div');
        card.className = 'result-card';
        card.style.animationDelay = `${index * 0.15}s`;

        card.innerHTML = `
            <div class="rc-top">
                <span class="rc-title">${prob.title}</span>
                <span class="rc-badge">⚠ Active Gap</span>
            </div>
            <div class="rc-cost-label">Estimated monthly impact:</div>
            <div class="rc-cost-value">UGX ${formatNumber(prob.costMin)} – ${formatNumber(prob.costMax)}</div>
            <div class="rc-cost-note">${prob.costNote}</div>
            
            <div class="rc-divider"></div>
            
            <div class="rc-sol-label">What we build to fix this:</div>
            <div class="rc-sol-name">${prob.solution}</div>
            <div class="rc-sol-desc">${prob.solutionDesc}</div>
            
            <div class="rc-pills">
                <span class="rc-pill ${prob.accent}">Setup: ${formatNumber(prob.priceSetup)} UGX</span>
                <span class="rc-pill ${prob.accent}">Monthly: ${formatNumber(prob.priceMonthly)}/mo</span>
            </div>
        `;
        resultsList.appendChild(card);
    });

    document.getElementById('totalLoss').textContent = `UGX ${formatNumber(totalLossMin)} – ${formatNumber(totalLossMax)}`;
    document.getElementById('totalInvestment').textContent = `UGX ${formatNumber(totalSetup)} setup + ${formatNumber(totalMonthly)}/mo`;
    
    const firstMonthROI = totalLossMin - (totalSetup + totalMonthly);
    const roiEl = document.getElementById('roiText');
    
    if (firstMonthROI > 0) {
        roiEl.textContent = `Your estimated ROI in month 1: +UGX ${formatNumber(firstMonthROI)}`;
        roiEl.className = 'roi-label text-green';
    } else {
        const paybackMonths = Math.ceil(totalSetup / totalLossMin);
        roiEl.textContent = `Estimated system payback period: ${paybackMonths} months`;
        roiEl.className = 'roi-label text-amber';
    }

    updateWhatsAppCTA(selectedData);
}

function updateWhatsAppCTA(selectedData) {
    const btn = document.getElementById('btnBookConsultation');
    const problemTitles = selectedData.map(p => p.title).join(', ');
    const baseMsg = `Hello, I used the discovery tool on your website. I am looking to fix these gaps: ${problemTitles}. I would like to book a free consultation.`;
    const waLink = `https://wa.me/256701098494?text=${encodeURIComponent(baseMsg)}`;
    btn.href = waLink;
}

function formatNumber(num) {
    return num.toLocaleString('en-US');
}

// ==========================================================================
// SCROLL ANIMATIONS & NAV
// ==========================================================================

function initAnimations() {
    const fadeElements = document.querySelectorAll('.bento-card, .pricing-card, .split-layout > div');
    fadeElements.forEach(el => el.classList.add('fade-up'));

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Determine index for stagger among currently intersecting elements
                const cards = Array.from(entry.target.parentElement.children);
                const index = cards.indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, Math.max(0, index) * 80); // Tighter stagger
                
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // Active Nav Links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-center a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const navCenter = document.querySelector('.nav-center');
    const navRight = document.querySelector('.nav-right');

    if (toggle) {
        toggle.addEventListener('click', () => {
            const isVisible = navCenter.style.display === 'flex';
            if (isVisible) {
                navCenter.style.display = 'none';
                navRight.style.display = 'none';
            } else {
                navCenter.style.display = 'flex';
                navCenter.style.flexDirection = 'column';
                navCenter.style.position = 'absolute';
                navCenter.style.top = '100%';
                navCenter.style.left = '0';
                navCenter.style.width = '100%';
                navCenter.style.background = '#fff';
                navCenter.style.padding = '2rem';
                navCenter.style.boxShadow = 'var(--shadow-card)';
                
                navRight.style.display = 'flex';
                navRight.style.position = 'absolute';
                navRight.style.top = '100%';
                navRight.style.marginTop = '180px';
                navRight.style.left = '2rem';
            }
        });
    }
}

// ==========================================================================
// CONTACT FORM AJAX SUBMISSION
// ==========================================================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent redirect
        
        const btn = form.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        
        // Loading state
        btn.innerHTML = 'Sending...';
        btn.disabled = true;

        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success state
                btn.innerHTML = 'Message Sent ✓';
                btn.style.backgroundColor = 'var(--accent-green)';
                btn.style.color = '#fff';
                form.reset();
                
                // Reset after 4 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = 'white';
                    btn.style.color = '#0D1117';
                    btn.disabled = false;
                }, 4000);
            } else {
                // Error state
                btn.innerHTML = 'Error. Try Again.';
                btn.disabled = false;
            }
        } catch (error) {
            btn.innerHTML = 'Error. Try Again.';
            btn.disabled = false;
            console.error('Form submission error:', error);
        }
    });
}

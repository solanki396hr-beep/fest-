let events = [];
let currentCategory = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    await fetchEvents();
    renderTrending();
    renderEvents();

    // Modal Logic
    const authModal = document.getElementById('authModal');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const closeAuth = document.getElementById('closeAuth');

    if (loginBtn) loginBtn.addEventListener('click', () => authModal.classList.remove('hidden'));
    if (signupBtn) signupBtn.addEventListener('click', () => authModal.classList.remove('hidden'));
    if (closeAuth) closeAuth.addEventListener('click', () => authModal.classList.add('hidden'));

    // Search Logic
    const searchForm = document.getElementById('searchSubmitForm');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = document.getElementById('searchInput').value.toLowerCase();
            const filtered = events.filter(ev => 
                ev.title.toLowerCase().includes(query) || 
                ev.college.toLowerCase().includes(query)
            );
            renderGrid(filtered);
            document.getElementById('discover').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

const mockEventData = [
    { id: 1, title: "Oasis '26", category: "cultural", date: "Oct 24, 2026", college: "BITS Pilani", price: "₹999", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: true, promoted: true },
    { id: 2, title: "TechNova", category: "tech", date: "Nov 12, 2026", college: "IIT Bombay", price: "Free", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: true, promoted: false },
    { id: 3, title: "Smart India Hackathon", category: "government", date: "Dec 05, 2026", college: "National Level (Multiple Nodes)", price: "Free", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: false, promoted: true },
    { id: 4, title: "G20 University Connect", category: "government", date: "Jan 15, 2027", college: "Delhi University", price: "Free", image: "https://images.unsplash.com/photo-1555436169-20e8399402c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: true, promoted: true },
    { id: 5, title: "Spardha", category: "sports", date: "Feb 20, 2027", college: "IIT BHU", price: "₹500", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: false, promoted: false },
    { id: 6, title: "E-Summit", category: "business", date: "Mar 10, 2027", college: "IIT Madras", price: "₹750", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", trending: false, promoted: false }
];

async function fetchEvents() {
    try {
        const response = await fetch('http://localhost:5000/api/events');
        if (response.ok) {
            events = await response.json();
        } else {
            console.warn("Backend not running, falling back to mock data.");
            events = mockEventData;
        }
    } catch (err) {
        console.warn("Backend not reachable. Falling back to mock data.");
        events = mockEventData;
    }
}

// Render Trending Events (Horizontal Scroll)
function renderTrending() {
    const container = document.getElementById('trendingGrid');
    if (!container) return;

    const trendingEvents = events.filter(e => e.trending && e.category !== 'government');
    container.innerHTML = trendingEvents.map(ev => createCardHTML(ev)).join('');
}

// Render Govt Events
function renderGovt() {
    const container = document.getElementById('govtGrid');
    if (!container) return;

    const govtEvents = events.filter(e => e.category === 'government');
    container.innerHTML = govtEvents.map(ev => createCardHTML(ev)).join('');
}

// Render Main Grid
function renderEvents() {
    renderGovt(); // Ensure govt section renders

    let filtered = events.filter(e => e.category !== 'government'); // Exclude govt from standard grid
    if (currentCategory !== 'all') {
        filtered = filtered.filter(e => e.category === currentCategory);
    }
    renderGrid(filtered);
}

function renderGrid(data) {
    const container = document.getElementById('eventsGrid');
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; grid-column: 1/-1;">No events found.</p>';
        return;
    }
    container.innerHTML = data.map(ev => createCardHTML(ev)).join('');
}

// Global filter function called from HTML inline onclick
window.filterCategory = function(category, btnElement) {
    currentCategory = category;
    
    // Update active state on buttons
    document.querySelectorAll('#categoryFilters .glass-card').forEach(card => {
        card.classList.remove('active');
        card.style.borderColor = 'var(--glass-border)';
    });
    
    const clickedBtn = btnElement || (typeof event !== 'undefined' ? event.currentTarget : null);
    if (clickedBtn) {
        clickedBtn.classList.add('active');
        clickedBtn.style.borderColor = 'var(--primary)';
    }

    renderEvents();
};

function createCardHTML(ev) {
    const priceClass = ev.price === 'Free' ? 'free' : '';
    const promotedBadge = ev.promoted ? `<span class="event-tag promoted"><i class="ph-fill ph-fire"></i> Promoted</span>` : '';
    const categoryBadge = `<span class="event-tag" style="text-transform: capitalize;">${ev.category}</span>`;

    return `
        <div class="event-card" onclick="window.location.href='event-detail.html?id=${ev.id}'">
            <img src="${ev.image}" alt="${ev.title}" class="event-card-img">
            <div class="event-card-body">
                <div class="event-tags">
                    ${promotedBadge}
                    ${categoryBadge}
                </div>
                <h3 class="event-title">${ev.title}</h3>
                <div class="event-meta">
                    <span><i class="ph ph-map-pin"></i> ${ev.college}</span>
                    <span><i class="ph ph-calendar"></i> ${ev.date}</span>
                </div>
                <div class="event-footer">
                    <span class="event-price ${priceClass}">${ev.price}</span>
                    <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem;">View Details</button>
                </div>
            </div>
        </div>
    `;
}

// ==========================================================================
// Leaderboard Logic
// ==========================================================================
const mockLeaderboard = [
    { rank: 1, college: 'BITS Pilani', points: '12,450' },
    { rank: 2, college: 'IIT Bombay', points: '11,200' },
    { rank: 3, college: 'NIT Surathkal', points: '9,850' },
    { rank: 4, college: 'Delhi University', points: '8,400' },
    { rank: 5, college: 'VIT Vellore', points: '7,950' }
];

function renderLeaderboard() {
    const container = document.getElementById('leaderboardData');
    if (!container) return;

    container.innerHTML = '';
    mockLeaderboard.forEach(item => {
        const rankClass = item.rank <= 3 ? `rank-${item.rank}` : '';
        const row = document.createElement('div');
        row.className = `leaderboard-row ${rankClass}`;
        
        row.innerHTML = `
            <div class="rank-badge">${item.rank}</div>
            <div style="font-weight: 500;">${item.college}</div>
            <div style="text-align: right; color: var(--primary); font-family: var(--font-heading); font-weight: 700;">${item.points} <span style="font-size: 0.7rem; color: var(--text-muted); font-weight: 400;">pts</span></div>
        `;
        container.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderLeaderboard();
});

// ==========================================================================
// Professional AI Chatbot Logic (State Machine)
// ==========================================================================
let chatState = 'INIT'; // INIT, ASK_NAME, ASK_COLLEGE, ASK_INTEREST, READY
let chatUser = { 
    name: localStorage.getItem('ch_user_name') || '',
    college: localStorage.getItem('ch_user_college') || '',
    interest: localStorage.getItem('ch_user_interest') || ''
};

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('chatToggleBtn');
    const closeBtn = document.getElementById('closeChatBtn');
    const chatWindow = document.getElementById('chatWindow');

    if (toggleBtn && closeBtn && chatWindow) {
        toggleBtn.addEventListener('click', () => {
            chatWindow.classList.toggle('hidden');
            if (!chatWindow.classList.contains('hidden')) {
                initChat();
            }
        });
        closeBtn.addEventListener('click', () => chatWindow.classList.add('hidden'));
    }
});

function initChat() {
    const body = document.getElementById('chatBody');
    if (chatUser.name && chatUser.college && chatUser.interest) {
        chatState = 'READY';
        updateChatBody(`Welcome back, **${chatUser.name}** from **${chatUser.college}**! I've found some new **${chatUser.interest}** events for you.`, 'bot');
        renderQuickReplies(['Show Events', 'Upcoming Hackathons', 'Help']);
    } else {
        body.innerHTML = ''; // Clear for fresh onboarding
        updateChatBody("Hello! I'm **FestConnect AI**, your personalized event discovery assistant. \n\nTo get started, what is your **full name**?", 'bot');
        chatState = 'ASK_NAME';
    }
}

function handleChatEnter(event) {
    if (event.key === 'Enter') sendChatMessage();
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    updateChatBody(text, 'user');
    input.value = '';
    
    showTyping();

    setTimeout(() => {
        hideTyping();
        const response = processLogic(text);
        updateChatBody(response, 'bot');
    }, 1000);
}

function processLogic(input) {
    const low = input.toLowerCase();

    if (chatState === 'ASK_NAME') {
        chatUser.name = input;
        localStorage.setItem('ch_user_name', input);
        chatState = 'ASK_COLLEGE';
        return `Nice to meet you, **${input}**! Which **college or university** do you attend?`;
    }

    if (chatState === 'ASK_COLLEGE') {
        chatUser.college = input;
        localStorage.setItem('ch_user_college', input);
        chatState = 'ASK_INTEREST';
        renderQuickReplies(['Technical', 'Cultural', 'Sports', 'Workshops']);
        return `Got it! **${input}** is a great institution. \n\nWhat kind of fests are you most interested in? (e.g., Technical, Cultural, Sports)`;
    }

    if (chatState === 'ASK_INTEREST') {
        chatUser.interest = input;
        localStorage.setItem('ch_user_interest', input);
        chatState = 'READY';
        renderQuickReplies(['Show Top Fests', 'Search by Date', 'Reset Profile']);
        return `Excellent! I'll focus on finding the best **${input}** events for you. \n\nWould you like to see the trending ${input} fests in your area right now?`;
    }

    if (low.includes('show') || low.includes('fest') || low.includes('event')) {
        const category = chatUser.interest || 'Technical';
        return `Based on your interest in **${category}**, I recommend checking out the **Smart India Hackathon** and **Mood Indigo**. They are currently the highest rated!`;
    }

    if (low.includes('reset') || low.includes('clear')) {
        localStorage.clear();
        chatUser = { name: '', college: '', interest: '' };
        chatState = 'ASK_NAME';
        return "Profile reset! Let's start over. What is your name?";
    }

    return `I'm here for you, **${chatUser.name}**! Ask me about upcoming fests at **${chatUser.college}** or registration details.`;
}

function updateChatBody(text, sender) {
    const body = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    
    // Convert basic markdown-like bold
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    msgDiv.innerHTML = `
        <div class="msg-bubble">${formattedText}</div>
        <div class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
    `;
    
    body.appendChild(msgDiv);
    body.scrollTop = body.scrollHeight;
}

function showTyping() {
    const body = document.getElementById('chatBody');
    const typing = document.createElement('div');
    typing.id = 'typingIndicator';
    typing.className = 'typing-indicator';
    typing.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
}

function hideTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
}


function renderQuickReplies(replies) {
    const container = document.getElementById('quickReplies');
    if (!container) return; // Support window might not have this
    container.innerHTML = '';
    replies.forEach(r => {
        const btn = document.createElement('button');
        btn.className = 'quick-btn';
        btn.textContent = r;
        btn.onclick = () => {
            document.getElementById('chatInput').value = r;
            sendChatMessage();
        };
        container.appendChild(btn);
    });
}

// Technical Support Bot Logic
function handleSupportEnter(event) {
    if (event.key === 'Enter') sendSupportMessage();
}

function sendSupportMessage() {
    const input = document.getElementById('supportChatInput');
    const body = document.getElementById('supportChatBody');
    const text = input.value.trim();
    if (!text) return;

    // User message
    const uMsg = document.createElement('div');
    uMsg.className = 'message user';
    uMsg.innerHTML = `<div class="msg-bubble">${text}</div>`;
    body.appendChild(uMsg);
    input.value = '';
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        const bMsg = document.createElement('div');
        bMsg.className = 'message bot';
        let resp = "I've logged your concern and a technical human will be with you shortly. For immediate safety issues, please call the campus security line.";
        
        if (text.toLowerCase().includes('login') || text.toLowerCase().includes('sign in')) {
            resp = "If you're having trouble signing in, please clear your browser cache and ensure you're using your official university email.";
        }
        
        bMsg.innerHTML = `<div class="msg-bubble" style="background: rgba(239, 68, 68, 0.05); border-color: rgba(239, 68, 68, 0.1);">${resp}</div>`;
        body.appendChild(bMsg);
        body.scrollTop = body.scrollHeight;
    }, 800);
}

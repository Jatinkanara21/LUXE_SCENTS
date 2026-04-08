/* --- LUXE SCENTS: Premium Interaction Logic --- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 2. SPA-like Routing
    const navigateTo = (pageId) => {
        const pages = document.querySelectorAll('.page-content');
        pages.forEach(page => page.classList.remove('active'));

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Update Nav Links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        // Close Mobile Menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.style.display = 'none';

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Global event listener for any [data-page] element
    document.body.addEventListener('click', (e) => {
        const pageBtn = e.target.closest('[data-page]');
        if (pageBtn) {
            const pageId = pageBtn.dataset.page;
            navigateTo(pageId);
        }
    });

    // Handle initial hash or default to home
    const initialPage = window.location.hash ? window.location.hash.substring(1) : 'home';
    navigateTo(initialPage);

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        const isVisible = mobileMenu.style.display === 'block';
        mobileMenu.style.display = isVisible ? 'none' : 'block';
    });

    // 4. Sticky Navbar effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 5. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. --- VIDEO LOGIC ---
    const video = document.getElementById('perfume-video');
    const playBtn = document.getElementById('play-video-btn');
    const playIcon = document.getElementById('play-icon');
    const videoContainer = document.getElementById('video-container');

    const toggleVideo = () => {
        if (video.paused) {
            video.play();
            playBtn.style.opacity = '0';
            videoContainer.classList.add('playing');
        } else {
            video.pause();
            playBtn.style.opacity = '1';
            videoContainer.classList.remove('playing');
        }
    };

    if (playBtn && video) {
        playBtn.addEventListener('click', toggleVideo);
        video.addEventListener('click', toggleVideo);
        
        // Show play button when mouse moves over video
        videoContainer.addEventListener('mousemove', () => {
            if (!video.paused) {
                playBtn.style.opacity = '1';
                clearTimeout(videoContainer.hideBtnTimeout);
                videoContainer.hideBtnTimeout = setTimeout(() => {
                    if (!video.paused) playBtn.style.opacity = '0';
                }, 2000);
            }
        });
    }

    // 7. --- CHATBOT LOGIC ---
    let isChatOpen = false;
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatMessages = document.getElementById('chat-messages');

    const toggleChat = () => {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatbotWindow.classList.add('open');
            chatToggleBtn.querySelector('.chat-dot')?.remove();
            setTimeout(() => chatInput.focus(), 300);
        } else {
            chatbotWindow.classList.remove('open');
        }
    };

    chatToggleBtn.addEventListener('click', toggleChat);
    chatCloseBtn.addEventListener('click', toggleChat);

    const appendMessage = (text, sender) => {
        const msgWrap = document.createElement('div');
        msgWrap.className = `msg-wrap ${sender}`;
        
        const msgBubble = document.createElement('div');
        msgBubble.className = 'msg-bubble';
        
        // Basic Markdown-like formatting (bold)
        let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formattedText = formattedText.replace(/\n/g, '<br>');
        msgBubble.innerHTML = formattedText;
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'msg-time';
        const now = new Date();
        timeSpan.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        msgWrap.appendChild(msgBubble);
        msgWrap.appendChild(timeSpan);
        chatMessages.appendChild(msgWrap);
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showTypingIndicator = () => {
        const typingWrap = document.createElement('div');
        typingWrap.id = 'typing-indicator';
        typingWrap.className = 'msg-wrap bot';
        typingWrap.innerHTML = `
            <div class="msg-bubble" style="display:flex; align-items:center; gap:6px; height: 46px;">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatMessages.appendChild(typingWrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const removeTypingIndicator = () => {
        document.getElementById('typing-indicator')?.remove();
    };

    const sendChatMessage = async () => {
        const message = chatInput.value.trim();
        if (!message) return;

        appendMessage(message, 'user');
        chatInput.value = '';

        showTypingIndicator();

        // Simulate AI thinking
        setTimeout(() => {
            removeTypingIndicator();
            const responses = [
                "The Luxe Concierge is at your service. For a daytime scent, I recommend **Byredo Gypsy Water** for its light, piney freshness.",
                "Luxury is in the details. **Oud Wood** by Tom Ford is a masterpiece for evening wear.",
                "If you seek ultimate projection and sweetness, **Baccarat Rouge 540** remains our editor's top choice.",
                "I am processing your request. Would you like to know more about the fragrance pyramid (Top, Heart, Base notes)?"
            ];
            const randomReply = responses[Math.floor(Math.random() * responses.length)];
            appendMessage(randomReply, 'bot');
        }, 1500);
    };

    chatSendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // 7. --- MARKETING COMPONENTS ---
    // Close App Banner
    const closeAppBannerBtn = document.getElementById('close-app-banner');
    const mobileAppBanner = document.getElementById('mobile-app-banner');
    closeAppBannerBtn.addEventListener('click', () => {
        mobileAppBanner.classList.add('hide');
        setTimeout(() => mobileAppBanner.style.display = 'none', 500);
    });

    // SMS Modal Pop-up
    const smsModal = document.getElementById('sms-modal');
    const closeSmsModalBtn = document.getElementById('close-sms-modal');
    const modalSmsForm = document.getElementById('modal-sms-form');

    const showSmsModal = () => {
        if (!sessionStorage.getItem('smsModalSeen')) {
            setTimeout(() => {
                smsModal.classList.add('show');
                sessionStorage.setItem('smsModalSeen', 'true');
            }, 5000);
        }
    };
    showSmsModal();

    closeSmsModalBtn.addEventListener('click', () => {
        smsModal.classList.remove('show');
    });

    modalSmsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Welcome to the VIP Club! Your 15% discount code is LUXE15');
        smsModal.classList.remove('show');
    });

    // Forms handling
    document.getElementById('sms-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Subscribed to SMS updates!');
    });

    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Welcome to the Inner Circle!');
    });

    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Your inquiry has been sent to our concierge team.');
    });
});

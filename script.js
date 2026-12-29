// 1. Change Quote Feature
const quoteList = [
    '"Hobbies are the best way to discover yourself."',
    '"Life balance begins when we make time for the things we love."',
    '"Do not be too busy making a living that you forget to enjoy your free time."',
    '"Creativity thrives when the mind is given space to rest."',
    '"Time you enjoy wasting is not wasted time."'
];
let quoteIndex = 0;

function changeQuote() {
    const quoteText = document.getElementById('quote-text');
    if (quoteText) {
        quoteIndex = (quoteIndex + 1) % quoteList.length;
        quoteText.textContent = quoteList[quoteIndex];
    }
}

// 2. Hobby Popup Modal
function openInfo(title, description) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    if (modal && modalTitle && modalDesc) {
        modalTitle.textContent = title;
        modalDesc.textContent = description;
        modal.style.display = 'flex';
    }
}

const closeBtn = document.getElementById('close-btn');
const modal = document.getElementById('modal');

if (closeBtn && modal) {
    closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    });
}

// 3. Feedback System (Public User Can Add & Delete - Saved in localStorage)
const feedbackForm = document.getElementById('feedback-form');
const feedbackList = document.getElementById('feedback-list');

function loadFeedbackList() {
    try {
        const parsed = JSON.parse(localStorage.getItem('senaraiFeedback'));
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        return [];
    }
}

function saveFeedbackList(list) {
    try {
        localStorage.setItem('senaraiFeedback', JSON.stringify(list));
    } catch (err) {
        // Ignore storage quota/privacy errors
    }
}

function renderFeedback() {
    if (!feedbackList) return;
    const list = loadFeedbackList();
    feedbackList.innerHTML = '';

    if (list.length === 0) {
        const emptyEl = document.createElement('p');
        emptyEl.className = 'empty-feedback';
        emptyEl.style.color = 'var(--muted)';
        emptyEl.style.fontSize = '0.9rem';
        emptyEl.textContent = 'No feedback yet.';
        feedbackList.appendChild(emptyEl);
        return;
    }

    list.forEach(function (item, index) {
        const div = document.createElement('div');
        div.className = 'feedback-item';

        const header = document.createElement('div');
        header.className = 'fb-header';

        const nameEl = document.createElement('strong');
        nameEl.textContent = item.name || 'Anonymous';

        const rightSpan = document.createElement('span');
        rightSpan.textContent = (item.time || '') + ' ';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete-fb';
        deleteBtn.textContent = 'Delete';

        deleteBtn.addEventListener('click', function () {
            const currentList = loadFeedbackList();
            currentList.splice(index, 1);
            saveFeedbackList(currentList);
            renderFeedback();
        });

        rightSpan.appendChild(deleteBtn);
        header.appendChild(nameEl);
        header.appendChild(rightSpan);

        const messageEl = document.createElement('p');
        messageEl.textContent = item.message || '';

        div.appendChild(header);
        div.appendChild(messageEl);
        feedbackList.appendChild(div);
    });
}

if (feedbackForm) {
    renderFeedback();

    feedbackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameInput = document.getElementById('fb-name');
        const msgInput = document.getElementById('fb-message');
        if (!nameInput || !msgInput) return;

        const name = nameInput.value.trim();
        const message = msgInput.value.trim();
        if (!name || !message) return;

        const list = loadFeedbackList();
        const time = new Date().toLocaleString('en-MY');
        list.unshift({ name: name, message: message, time: time });

        saveFeedbackList(list);
        feedbackForm.reset();
        renderFeedback();
    });
}

// 4. Live Clock
function updateClock() {
    const clockEl = document.getElementById('jam-live');
    if (!clockEl) return;

    const now = new Date();
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };

    clockEl.textContent = now.toLocaleString('en-MY', options);
}

updateClock();
setInterval(updateClock, 1000);

// 5. Auto-update Footer Year
const yearEl = document.getElementById('tahun');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// 6. Auto-highlight Active Navigation Link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(function (link) {
    const href = (link.getAttribute('href') || '').split('/').pop();
    link.classList.toggle('active', href === currentPage);
});

// 7. Favorite Songs: Now Playing Indicator
function setNowPlaying(songInfo, btn) {
    const titleEl = document.getElementById('now-playing-title');
    if (titleEl) {
        titleEl.textContent = songInfo;
    }

    try {
        sessionStorage.setItem('nowPlayingSong', songInfo);
    } catch (err) {
        // Ignore storage errors
    }

    const rows = document.querySelectorAll('#song-table tbody tr');
    rows.forEach(function (r) {
        r.classList.remove('playing-row');
    });

    if (btn) {
        const row = btn.closest('tr');
        if (row) row.classList.add('playing-row');
    }
}

(function restoreNowPlaying() {
    const titleEl = document.getElementById('now-playing-title');
    if (!titleEl) return;
    try {
        const savedSong = sessionStorage.getItem('nowPlayingSong');
        if (savedSong) titleEl.textContent = savedSong;
    } catch (err) {
        // Ignore storage errors
    }
})();
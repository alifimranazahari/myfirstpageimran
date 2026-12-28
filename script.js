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
}

// 3. Feedback System (Public User Can Add & Delete - Saved in localStorage)
const feedbackForm = document.getElementById('feedback-form');
const feedbackList = document.getElementById('feedback-list');

function renderFeedback() {
    if (!feedbackList) return;
    const list = JSON.parse(localStorage.getItem('senaraiFeedback')) || [];
    feedbackList.innerHTML = '';

    if (list.length === 0) {
        feedbackList.innerHTML = '<p style="color:#7D8780; font-size:0.9rem;">No feedback yet.</p>';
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
            const currentList = JSON.parse(localStorage.getItem('senaraiFeedback')) || [];
            currentList.splice(index, 1);
            localStorage.setItem('senaraiFeedback', JSON.stringify(currentList));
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
        const name = document.getElementById('fb-name').value.trim();
        const message = document.getElementById('fb-message').value.trim();
        if (!name || !message) return;

        const list = JSON.parse(localStorage.getItem('senaraiFeedback')) || [];
        const time = new Date().toLocaleString('en-MY');
        list.unshift({ name: name, message: message, time: time });

        localStorage.setItem('senaraiFeedback', JSON.stringify(list));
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
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// 7. Favorite Songs: Now Playing Indicator
function setNowPlaying(songInfo, btn) {
    const titleEl = document.getElementById('now-playing-title');
    if (titleEl) {
        titleEl.textContent = songInfo;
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
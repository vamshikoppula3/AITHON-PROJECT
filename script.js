function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// Chatbot responses
const responses = {
    'schedule': 'Academic schedules: Monday-Friday 8AM-5PM, classes start at 9AM.',
    'facility': 'Facility timings: Library 8AM-10PM, Gym 6AM-10PM, Cafeteria 7AM-9PM.',
    'event': 'Upcoming events: Orientation Sep 1, Career Fair Sep 15, Sports Day Oct 10.',
    'dining': 'Dining services: Cafeteria open 7AM-9PM, offers various meals.',
    'library': 'Library resources: Open 8AM-10PM, books, computers available.',
    'administrative': 'Administrative procedures: Contact office for admissions, grades, etc.',
    'default': 'I\'m sorry, I didn\'t understand. Try asking about schedules, facilities, events, dining, library, or administrative procedures.'
};

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.toLowerCase();
    if (message.trim() === '') return;

    addMessage('You: ' + input.value);
    input.value = '';

    let response = responses.default;
    for (let key in responses) {
        if (message.includes(key)) {
            response = responses[key];
            break;
        }
    }

    setTimeout(() => addMessage('Bot: ' + response), 500);
}

function addMessage(message) {
    const history = document.getElementById('chat-history');
    const p = document.createElement('p');
    p.textContent = message;
    history.appendChild(p);
    history.scrollTop = history.scrollHeight;
}

// Show home by default
showSection('home');

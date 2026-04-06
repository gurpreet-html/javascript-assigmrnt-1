let events = [];

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}

function addEvent() {
  const name = document.getElementById('eventName').value;
  const date = document.getElementById('eventDate').value;
  const location = document.getElementById('eventLocation').value;

  if (!name || !date || !location) {
    alert('Please fill all fields');
    return;
  }

  const event = { name, date, location };
  events.push(event);
  displayEvents();

  document.getElementById('eventName').value = '';
  document.getElementById('eventDate').value = '';
  document.getElementById('eventLocation').value = '';

  showSection('dashboard');
}

function displayEvents() {
  const list = document.getElementById('eventList');
  list.innerHTML = '';

  events.forEach(event => {
    const div = document.createElement('div');
    div.className = 'event-item';
    div.innerHTML = `
      <strong>${event.name}</strong><br>
      Date: ${event.date}<br>
      Location: ${event.location}
    `;
    list.appendChild(div);
  });
}

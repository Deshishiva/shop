// ==== Elements ====
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const messages = document.getElementById('messages');

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const results = document.getElementById('results');

// Backend base URL
const BACKEND_URL = 'http://localhost:3000';

// ==== Helper to append chat messages ====
function appendMessage(sender, text) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  msgDiv.textContent = text;
  messages.appendChild(msgDiv);
  messages.scrollTop = messages.scrollHeight;
}

// ==== Chat functionality ====
sendBtn.addEventListener('click', async () => {
  const query = userInput.value.trim();
  if (!query) return;

  appendMessage('user', query);
  userInput.value = '';

  try {
    const res = await fetch(`${BACKEND_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });
    const data = await res.json();
    appendMessage('bot', data.reply || 'No reply');
  } catch (err) {
    console.error(err);
    appendMessage('bot', 'Error fetching response.');
  }
});

// Allow pressing Enter to send
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

// ==== Search functionality ====
async function doSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    results.innerHTML = '';
    return;
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/search?query=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (!data.length) {
      results.innerHTML = '<p>No results found.</p>';
      return;
    }

    results.innerHTML = data.map(m => `
      <div class="mobile-card">
        <img src="${BACKEND_URL}/${m.image}" alt="${m.name}" />
        <div class="mobile-info">
          <h3>${m.name}</h3>
          <p>Brand: ${m.brand}</p>
          <p>Price: ₹${m.price}</p>
          <p>Camera: ${m.camera}</p>
          <p>Battery: ${m.battery}</p>
          <p>Rating: ⭐ ${m.rating}</p>
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error(err);
    results.innerHTML = '<p>Error fetching results.</p>';
  }
}

searchButton.addEventListener('click', doSearch);

// Press Enter in search input
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') doSearch();
});

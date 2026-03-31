const eventsData = [
  {
    id: 1,
    name: "Jazz Under the Stars",
    category: "Music",
    date: "April 12, 2025",
    time: "7:30 PM",
    location: "Central Park Bandshell, NYC",
    description:
      "An enchanting evening of live jazz beneath an open sky. Featuring top quartets and special guests performing classics and originals.",
    price: "$25",
    emoji: "🎷",
    grad: "grad-1",
    day: "12",
    mon: "APR",
  },
  {
    id: 2,
    name: "AI & Innovation Summit",
    category: "Tech",
    date: "April 18, 2025",
    time: "9:00 AM",
    location: "Moscone Center, San Francisco",
    description:
      "A full-day conference on artificial intelligence, machine learning, and the future of tech — with talks, demos, and networking.",
    price: "Free",
    emoji: "🤖",
    grad: "grad-2",
    day: "18",
    mon: "APR",
  },
  {
    id: 3,
    name: "Street Food Festival",
    category: "Food",
    date: "April 20, 2025",
    time: "11:00 AM",
    location: "Millennium Park, Chicago",
    description:
      "Over 60 vendors serving cuisines from around the world. Taste, explore, and celebrate flavors from every corner of the globe.",
    price: "$10",
    emoji: "🍜",
    grad: "grad-3",
    day: "20",
    mon: "APR",
  },
  {
    id: 4,
    name: "Urban Canvas: Open Studios",
    category: "Art",
    date: "April 26, 2025",
    time: "2:00 PM",
    location: "Wynwood Arts District, Miami",
    description:
      "Step inside working studios and watch painters, sculptors, and muralists create. Meet the artists and grab original pieces.",
    price: "$15",
    emoji: "🎨",
    grad: "grad-4",
    day: "26",
    mon: "APR",
  },
  {
    id: 5,
    name: "City Marathon 2025",
    category: "Sports",
    date: "May 4, 2025",
    time: "6:00 AM",
    location: "Lakefront Trail, Chicago",
    description:
      "Join thousands of runners for the city's biggest race of the year a 26.2-mile route through iconic neighborhoods and scenic lakefront.",
    price: "$55",
    emoji: "🏅",
    grad: "grad-5",
    day: "4",
    mon: "MAY",
  },
];

let activeCategory = "All";

function renderEvents(list) {
  const grid = document.getElementById("eventsGrid");
  const no = document.getElementById("noResults");

  const cards = grid.querySelectorAll(".event-card");
  cards.forEach((c) => c.remove());

  if (list.length === 0) {
    no.style.display = "flex";
    return;
  }
  no.style.display = "none";

  list.forEach((e, i) => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
        <div class="card-img ${e.grad}">
          <div class="card-img-pattern">${e.emoji}</div>
          <div class="card-img-overlay"></div>
          <span class="card-category">${e.category}</span>
          <div class="card-date-badge">
            <div class="day">${e.day}</div>
            <div class="mon">${e.mon}</div>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title">${e.name}</div>
          <div class="card-meta">
            <div class="meta-item">
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              ${e.date} · ${e.time}
            </div>
            <div class="meta-item">
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              ${e.location}
            </div>
          </div>
          <p class="card-desc">${e.description}</p>
        </div>
        <div class="card-footer">
          <div class="card-price">${e.price} <span>/ person</span></div>
          <button class="btn-register" onclick="handleRegister(this, '${e.name}')">Register</button>
        </div>
      `;
    grid.appendChild(card);
  });
}

function filterEvents() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = eventsData.filter((e) => {
    const matchSearch =
      e.name.toLowerCase().includes(query) ||
      e.location.toLowerCase().includes(query) ||
      e.description.toLowerCase().includes(query);
    const matchCat = activeCategory === "All" || e.category === activeCategory;
    return matchSearch && matchCat;
  });
  renderEvents(filtered);
}

function setCategory(cat, el) {
  activeCategory = cat;
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  filterEvents();
}

function handleRegister(btn, name) {
  btn.textContent = "✓ Registered!";
  btn.style.background = "var(--accent)";
  btn.style.color = "#fff";
  btn.style.borderColor = "var(--accent)";
  btn.disabled = true;
  btn.style.opacity = "1";
}

function handleContact(btn) {
  btn.textContent = "✓ Message Sent!";
  btn.style.background = "#2a9d4a";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Send Message";
    btn.style.background = "";
    btn.disabled = false;
  }, 3500);
}

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});
function closeMobile() {
  hamburger.classList.remove("open");
  mobileMenu.classList.remove("open");
}

const reveals = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
reveals.forEach((r) => obs.observe(r));

renderEvents(eventsData);

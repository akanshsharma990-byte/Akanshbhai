
const now = new Date();

document.getElementById("today").textContent =
  now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

document.getElementById("year").textContent = now.getFullYear();

// Search news stories
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const empty = document.getElementById("empty");

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const query = searchInput.value.trim().toLowerCase();
  let count = 0;

  document.querySelectorAll(".searchable").forEach(article => {
    const text = (
      article.innerText + " " + article.dataset.search
    ).toLowerCase();

    const match = !query || text.includes(query);

    article.style.display = match ? "" : "none";

    if (match) count++;
  });

  empty.style.display = count ? "none" : "block";
});

// Newsletter demo
document.getElementById("newsletter").addEventListener("submit", function (e) {
  e.preventDefault();

  document.getElementById("subscribeMsg").textContent =
    "Thanks for subscribing! This is a demo newsletter form.";

  this.reset();
});

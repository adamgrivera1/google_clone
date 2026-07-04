const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const luckyBtn = document.getElementById("luckyBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const query = input.value.trim();

    if (query) {
        const url = "https://www.google.com/search?q=" + encodeURIComponent(query);
        window.location.href = url;
    }
});

luckyBtn.addEventListener("click", function () {
    const query = input.value.trim();

    if (query) {
        const url = "https://www.google.com/search?q=" + encodeURIComponent(query) + "&btnI=I";
        window.location.href = url;
    }
});
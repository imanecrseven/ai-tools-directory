
const searchInput = document.getElementById('searchInput');
const toolCards = document.querySelectorAll('.tool-card');
const filterBtns = document.querySelectorAll('.filter-btn');

searchInput.addEventListener('input', function () {
    const query = searchInput.value.toLowerCase().trim();

    toolCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        if (cardText.includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filterValue = this.textContent.toLowerCase().trim();

        toolCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            if (filterValue === 'tous' || cardText.includes(filterValue)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
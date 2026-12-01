document.querySelectorAll('.user-badges').forEach((kontejner) => {
    kontejner.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0) {
            e.preventDefault();
            kontejner.scrollLeft += e.deltaY;
        }
    });
});

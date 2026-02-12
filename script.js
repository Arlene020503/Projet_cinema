const movies = [
    { title: "Inception", year: 2010, rating: 8.8, image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=400" },
    { title: "Interstellar", year: 2014, rating: 8.7, image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400" },
    { title: "The Dark Knight", year: 2008, rating: 9.0, image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=400" },
    { title: "Avatar", year: 2009, rating: 7.9, image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400" }
];

const container = document.getElementById('movie-container');

function displayMovies() {
    container.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img src="${movie.image}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>Année : ${movie.year}</p>
                <p class="rating">Note: ${movie.rating}/10</p>
            </div>
        </div>
    `).join('');
}

displayMovies();
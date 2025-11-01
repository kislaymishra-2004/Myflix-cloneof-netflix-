// Sample movie data
const movies = [
    {
        id: 1,
        title: "Stranger Things",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
        year: 2016,
        rating: 8.7,
        duration: "51m",
        genre: ["Horror", "Drama", "Sci-Fi"],
        thumbnail: "assets/images/thumbnails/stranger-things.jpg",
        poster: "assets/images/posters/stranger-things-poster.jpg",
        video: "assets/videos/stranger-things-trailer.mp4"
    },
    {
        id: 2,
        title: "The Witcher",
        description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny.",
        year: 2019,
        rating: 8.2,
        duration: "60m",
        genre: ["Fantasy", "Action", "Drama"],
        thumbnail: "assets/images/thumbnails/witcher.jpg",
        poster: "assets/images/posters/witcher-poster.jpg",
        video: "assets/videos/witcher-trailer.mp4"
    },
    {
        id: 3,
        title: "Breaking Bad",
        description: "A high school chemistry teacher diagnosed with cancer turns to a life of crime.",
        year: 2008,
        rating: 9.5,
        duration: "49m",
        genre: ["Crime", "Drama", "Thriller"],
        thumbnail: "assets/images/thumbnails/breaking-bad.jpg",
        poster: "assets/images/posters/breaking-bad-poster.jpg",
        video: "assets/videos/breaking-bad-trailer.mp4"
    },
    {
        id: 4,
        title: "The Crown",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign.",
        year: 2016,
        rating: 8.6,
        duration: "58m",
        genre: ["Drama", "History"],
        thumbnail: "assets/images/thumbnails/crown.jpg",
        poster: "assets/images/posters/crown-poster.jpg",
        video: "assets/videos/crown-trailer.mp4"
    },
    {
        id: 5,
        title: "Dark",
        description: "A family saga with a supernatural twist, set in a German town.",
        year: 2017,
        rating: 8.8,
        duration: "60m",
        genre: ["Crime", "Drama", "Mystery"],
        thumbnail: "assets/images/thumbnails/dark.jpg",
        poster: "assets/images/posters/dark-poster.jpg",
        video: "assets/videos/dark-trailer.mp4"
    },
    {
        id: 6,
        title: "Money Heist",
        description: "An unusual group of robbers attempt to carry out the most perfect robbery.",
        year: 2017,
        rating: 8.3,
        duration: "70m",
        genre: ["Action", "Crime", "Mystery"],
        thumbnail: "assets/images/thumbnails/money-heist.jpg",
        poster: "assets/images/posters/money-heist-poster.jpg",
        video: "assets/videos/money-heist-trailer.mp4"
    }
];

// DOM Elements
const trendingRow = document.getElementById('trending-row');
const continueRow = document.getElementById('continue-row');
const picksRow = document.getElementById('picks-row');
const videoModal = document.getElementById('videoModal');
const moviePlayer = document.getElementById('moviePlayer');
const closeModal = document.querySelector('.close');

// Initialize the app
function init() {
    loadMovies();
    setupEventListeners();
    setupScrollEffects();
}

// Load movies into rows
function loadMovies() {
    // Trending Now - all movies
    movies.forEach(movie => {
        trendingRow.appendChild(createMovieCard(movie));
    });

    // Continue Watching - first 4 movies
    movies.slice(0, 4).forEach(movie => {
        continueRow.appendChild(createMovieCard(movie));
    });

    // Top Picks - shuffled movies
    const shuffled = [...movies].sort(() => 0.5 - Math.random());
    shuffled.forEach(movie => {
        picksRow.appendChild(createMovieCard(movie));
    });
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.thumbnail}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/200x300/333333/666666?text=No+Image'">
        <div class="movie-info">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-meta">${movie.year} • ${movie.rating}/10</div>
        </div>
    `;

    card.addEventListener('click', () => playMovie(movie));
    return card;
}

// Play movie in modal
function playMovie(movie) {
    moviePlayer.src = movie.video;
    videoModal.style.display = 'block';
    moviePlayer.play();
}

// Setup event listeners
function setupEventListeners() {
    // Close modal
    closeModal.addEventListener('click', () => {
        videoModal.style.display = 'none';
        moviePlayer.pause();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoModal.style.display = 'none';
            moviePlayer.pause();
        }
    });

    // Play button in hero
    document.querySelector('.btn-primary').addEventListener('click', () => {
        playMovie(movies[0]); // Play the first movie
    });
}

// Setup scroll effects
function setupScrollEffects() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Simple search functionality (placeholder)
function searchMovies(query) {
    console.log('Searching for:', query);
    // In a real app, this would filter and display results
    alert(`Search functionality would show results for: ${query}`);
}

// Export for global access (if needed)
window.searchMovies = searchMovies;

// Get saved movies from browser storage
let movies = JSON.parse(localStorage.getItem("cineoraMovies")) || [];

// Get HTML elements
const movieForm = document.getElementById("movieForm");
const movieList = document.getElementById("movieList");
const searchInput = document.getElementById("searchInput");

// Save movies
function saveMovies() {
    localStorage.setItem("cineoraMovies", JSON.stringify(movies));
}

// Add a movie
movieForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("movieName").value.trim();
    const genre = document.getElementById("genre").value;
    const rating = Number(document.getElementById("rating").value);

    if (name === "" || rating < 0.5 || rating > 5 || !Number.isFinite(rating)) {
        alert("Please enter a valid movie name and rating.");
        return;
    }

    const movie = {
        name: name,
        genre: genre,
        rating: rating
    };

    movies.push(movie);

    saveMovies();

    displayMovies(movies);
    updateMaths();

    movieForm.reset();

});

// Display movies
function displayMovies(movieArray) {

    movieList.innerHTML = "";

    if (movieArray.length === 0) {
        movieList.innerHTML =
            '<p class="empty-message">No movies found. Add your first movie!</p>';
        return;
    }

    movieArray.forEach(function(movie) {

        const card = document.createElement("div");
        card.className = "movie-card";

        const title = document.createElement("h3");
        title.textContent = movie.name;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + movie.genre;

        const rating = document.createElement("p");
        rating.className = "movie-rating";
        rating.textContent = "★ " + movie.rating + " / 5";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Remove Movie";

        deleteButton.addEventListener("click", function() {

            const movieIndex = movies.indexOf(movie);

            if (movieIndex !== -1) {
                movies.splice(movieIndex, 1);

                saveMovies();
                displayMovies(movies);
                updateMaths();
            }

        });

        card.appendChild(title);
        card.appendChild(genre);
        card.appendChild(rating);
        card.appendChild(deleteButton);

        movieList.appendChild(card);

    });

}

// Search movies
function searchMovies() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMovies = movies.filter(function(movie) {

        return movie.name.toLowerCase().includes(searchText);

    });

    displayMovies(filteredMovies);

}

document.getElementById("searchButton").addEventListener("click", searchMovies);

searchInput.addEventListener("input", searchMovies);

document.getElementById("showAllButton").addEventListener("click", function() {

    searchInput.value = "";
    displayMovies(movies);

});

// Maths Corner
function updateMaths() {

    const total = movies.length;

    if (total === 0) {

        document.getElementById("averageRating").textContent = "0 / 5";
        document.getElementById("totalMovies").textContent = "0";
        document.getElementById("highestRating").textContent = "0 / 5";

        return;
    }

    const ratings = movies.map(function(movie) {
        return movie.rating;
    });

    // Calculate average rating
    const sum = ratings.reduce(function(total, rating) {
        return total + rating;
    }, 0);

    const average = sum / total;

    // Find highest rating
    const highest = Math.max(...ratings);

    // Display results
    document.getElementById("averageRating").textContent =
        average.toFixed(2) + " / 5";

    document.getElementById("totalMovies").textContent = total;

    document.getElementById("highestRating").textContent =
        highest + " / 5";

}

// Load saved movies when website opens
displayMovies(movies);
updateMaths();

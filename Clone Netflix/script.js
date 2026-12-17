
const search = document.getElementById("searchInput");
const suggestions = document.getElementById("suggestions");
const movies = document.querySelectorAll(".movie-container img");

search.addEventListener("input", function() {

    let value = search.value.toLowerCase();

    suggestions.innerHTML = "";

    movies.forEach(function(movie) {

        let name = movie.alt.toLowerCase();

        if (name.includes(value)) {

            movie.style.display = "block";

            if (value !== "") {

                let item = document.createElement("div");

                item.textContent = movie.alt;
                item.className = "suggestion-item";

                item.onclick = function() {
                    search.value = movie.alt;
                    suggestions.innerHTML = "";
                    filterMovies(movie.alt);
                };

                suggestions.appendChild(item);
            }

        } else {
            movie.style.display = "none";
        }

    });

});


// Filter movies
function filterMovies(name) {

    movies.forEach(function(movie) {

        movie.style.display =
            movie.alt === name ? "block" : "none";

    });

}


// Explore button
function showMessage() {
    alert("Welcome to Netflix Clone!");
}


// Movie click
movies.forEach(function(movie) {

    movie.onclick = function() {
        alert("You selected " + movie.alt);
    };

});

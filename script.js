fetch("http://localhost:3000/films")
  .then((res) => res.json())
  .then((movies) => {
    const movieList = document.getElementById("movie-list");

    movies.forEach((movie) => {
      // Create list button for each movie
      const btn = document.createElement("button");
      btn.textContent = movie.title;
      btn.addEventListener("click", () => showMovie(movie));
      movieList.appendChild(btn);
    });

    // Show first movie by default
    if (movies.length > 0) {
      showMovie(movies[0]);
    }
  });

// Function to show movie details
function showMovie(movie) {
  document.getElementById("poster").src = movie.poster;
  document.getElementById("poster").alt = movie.title;
  document.getElementById("title").textContent = movie.title;
  document.getElementById("showtime").textContent = movie.showtime;
  document.getElementById("runtime").textContent = movie.runtime;
  document.getElementById("description").textContent = movie.description;

  const available = movie.capacity - movie.tickets_sold;
  document.getElementById("tickets").textContent = available;

  // Delete button
  const deleteContainer = document.getElementById("delete-container"); 
  deleteContainer.innerHTML = ""; // clear old button 

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Remove Movie";
  deleteButton.style.marginTop = "10px";

  deleteButton.addEventListener("click", () => {
    deleteFilm(movie.id);
  });

  deleteContainer.appendChild(deleteButton);

  // Buy Ticket button
  const btn = document.getElementById("buy-ticket");
  btn.disabled = available <= 0;
  btn.textContent = available > 0 ? "Buy Ticket" : "Sold Out";

  btn.onclick = () => {
    if (movie.tickets_sold < movie.capacity) {
      movie.tickets_sold++;
      const newAvailable = movie.capacity - movie.tickets_sold;
      document.getElementById("tickets").textContent = newAvailable;
      btn.textContent = newAvailable > 0 ? "Buy Ticket" : "Sold Out";
      btn.disabled = newAvailable <= 0;
    }
  };
}

// Function to delete a movie 
function deleteFilm(id) {
  fetch(`http://localhost:3000/films/${id}`, {
    method: "DELETE"
  })
    .then(res => {
      if (res.ok) {
        alert(`Movie with ID ${id} removed!`);
        location.reload(); // refresh to update list
      }
    })
    .catch(err => console.error("Delete failed:", err));
}

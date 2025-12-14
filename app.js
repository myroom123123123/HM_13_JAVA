// Основна логіка для кінобібліотеки
let movies = [];
let filteredMovies = [];
let genres = new Set();

// DOM елементи
const movieList = document.getElementById('movie-list');
const genreFilter = document.getElementById('genre-filter');
const sortFilter = document.getElementById('sort-filter');
const clearFilterBtn = document.getElementById('clear-filter');
const addMovieForm = document.getElementById('add-movie-form');

// Завантаження фільмів з JSON
fetch('movies.json')
  .then(res => res.json())
  .then(data => {
    movies = data;
    filteredMovies = [...movies];
    updateGenres();
    renderMovies(filteredMovies);
    renderGenreOptions();
  });

function updateGenres() {
  genres = new Set(movies.map(m => m.genre));
}

function renderMovies(list) {
  movieList.innerHTML = '';
  if (list.length === 0) {
    movieList.innerHTML = '<p>Немає фільмів для відображення.</p>';
    return;
  }
  list.forEach(movie => {
    const div = document.createElement('div');
    div.className = 'movie-card';
    div.innerHTML = `
      <h3>${movie.title}</h3>
      <p><strong>Режисер:</strong> ${movie.director}</p>
      <p><strong>Жанр:</strong> ${movie.genre}</p>
      <p><strong>Рік:</strong> ${movie.year}</p>
    `;
    movieList.appendChild(div);
  });
}

function renderGenreOptions() {
  genreFilter.innerHTML = '<option value="">Всі жанри</option>';
  genres.forEach(genre => {
    const option = document.createElement('option');
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  });
}

genreFilter.addEventListener('change', () => {
  filterAndSort();
});

sortFilter.addEventListener('change', () => {
  filterAndSort();
});

clearFilterBtn.addEventListener('click', () => {
  genreFilter.value = '';
  sortFilter.value = '';
  filterAndSort();
});

function filterAndSort() {
  let list = [...movies];
  const genre = genreFilter.value;
  const sort = sortFilter.value;
  if (genre) {
    list = list.filter(m => m.genre === genre);
  }
  if (sort === 'asc') {
    list.sort((a, b) => a.year - b.year);
  } else if (sort === 'desc') {
    list.sort((a, b) => b.year - a.year);
  }
  filteredMovies = list;
  renderMovies(filteredMovies);
}

addMovieForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = addMovieForm.title.value.trim();
  const director = addMovieForm.director.value.trim();
  const genre = addMovieForm.genre.value.trim();
  const year = parseInt(addMovieForm.year.value);
  if (!title || !director || !genre || isNaN(year)) {
    alert('Будь ласка, заповніть всі поля правильно!');
    return;
  }
  const newMovie = { title, director, genre, year };
  movies.push(newMovie);
  updateGenres();
  renderGenreOptions();
  filterAndSort();
  addMovieForm.reset();
});

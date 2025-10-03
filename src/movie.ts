const key: string = "586316f0";
const baseUrl: string = "http://www.omdbapi.com/";

type Movie = {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
}

let currentPage = 1;
let currentQuery = "action"; 
let loading = false;
let totalResults = 0;

async function fetchMovies(query: string, page: number): Promise<Movie[]> {
    const container = document.querySelector('.moviesContainer')! as HTMLDivElement;

    if (loading) return [];
    loading = true;

    if (page === 1) {
        container.innerHTML = `<p class="loading">Loading...</p>`;
    }

    try {
        const res = await fetch(`${baseUrl}?s=${query}&apikey=${key}&page=${page}`);
        if (!res.ok) throw new Error("Couldn't fetch movie data");

        const data = await res.json();

        if (data.Response === "False") throw new Error(data.Error);

        totalResults = parseInt(data.totalResults); 
        return data.Search as Movie[];
    } catch (err) {
        console.error(err);
        if (page === 1) {
            container.innerHTML = `<p class="error">No movies found</p>`;
        }
        return [];
    } finally {
        loading = false;
    }
}

const renderMovies = (list: Movie[], query: string, page: number) => {
    const container = document.querySelector(".moviesContainer")! as HTMLDivElement;

    
    if (page === 1) {
        container.innerHTML = `<h2 class="query">${query.charAt(0).toUpperCase() + query.slice(1)}</h2>`;
    }

    list.forEach(movie => {
        const movieContainer = document.createElement("div");
        movieContainer.classList.add("movie");
        movieContainer.innerHTML = `
            <img class="poster" src=${movie.Poster !== "N/A" ? movie.Poster : "img/download.png"}>
            <h2 class="title">${movie.Title}</h2>
            <h2 class="year">${movie.Year}</h2>
        `;
        container.appendChild(movieContainer);
    });
};


window.addEventListener("DOMContentLoaded", () => {
    fetchMovies(currentQuery, currentPage).then(movies => renderMovies(movies, currentQuery, currentPage));
});


const inputField = document.querySelector("#inputField") as HTMLInputElement;
const form = document.querySelector("form") as HTMLFormElement;

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let inputValue = inputField.value.trim();
    if (!inputValue) return;

    currentQuery = inputValue;
    currentPage = 1;
    fetchMovies(currentQuery, currentPage).then(movies => renderMovies(movies, currentQuery, currentPage));
    inputField.value = "";
});


const categoriesBtn = document.querySelectorAll(".categories");
categoriesBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        currentQuery = btn.textContent!;
        currentPage = 1;
        fetchMovies(currentQuery, currentPage).then(movies => renderMovies(movies, currentQuery, currentPage));
    });
});


window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        
        if ((currentPage * 10) < totalResults) {
            currentPage++;
            fetchMovies(currentQuery, currentPage).then(movies => renderMovies(movies, currentQuery, currentPage));
        }
    }
});

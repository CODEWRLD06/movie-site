var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const key = "586316f0";
const baseUrl = "http://www.omdbapi.com/";
let currentPage = 1;
let currentQuery = "action";
let loading = false;
let totalResults = 0;
function fetchMovies(query, page) {
    return __awaiter(this, void 0, void 0, function* () {
        const container = document.querySelector('.moviesContainer');
        if (loading)
            return [];
        loading = true;
        if (page === 1) {
            container.innerHTML = `<p class="loading">Loading...</p>`;
        }
        try {
            const res = yield fetch(`${baseUrl}?s=${query}&apikey=${key}&page=${page}`);
            if (!res.ok)
                throw new Error("Couldn't fetch movie data");
            const data = yield res.json();
            if (data.Response === "False")
                throw new Error(data.Error);
            totalResults = parseInt(data.totalResults);
            return data.Search;
        }
        catch (err) {
            console.error(err);
            if (page === 1) {
                container.innerHTML = `<p class="error">No movies found</p>`;
            }
            return [];
        }
        finally {
            loading = false;
        }
    });
}
const renderMovies = (list, query, page) => {
    const container = document.querySelector(".moviesContainer");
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
const inputField = document.querySelector("#inputField");
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let inputValue = inputField.value.trim();
    if (!inputValue)
        return;
    currentQuery = inputValue;
    currentPage = 1;
    fetchMovies(currentQuery, currentPage).then(movies => renderMovies(movies, currentQuery, currentPage));
    inputField.value = "";
});
const categoriesBtn = document.querySelectorAll(".categories");
categoriesBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        currentQuery = btn.textContent;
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
export {};
//# sourceMappingURL=movie.js.map
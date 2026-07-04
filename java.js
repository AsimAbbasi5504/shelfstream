// 1. DOM ELEMENTS SELECTION
const form = document.getElementById("library-form");
const title = document.getElementById("item-title");
const type = document.getElementById("item-type");
const genre = document.getElementById("item-genre");
const rating = document.getElementById("item-rating");
const submit = document.getElementById("submit-btn");
const search = document.getElementById("search-input");
const filter = document.getElementById("filter-genre");
const sort = document.getElementById("sort-by");
const library = document.getElementById("library-grid");


let formData = JSON.parse(localStorage.getItem("library-form")) || [];
function displayCards(dataList = formData) {
    library.innerHTML = "";
    dataList.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-id", item.id);
        card.innerHTML = `
            <span class="badge">${item.type}</span>
            <h3>${item.title}</h3>
            <p><strong>Genre:</strong> ${item.genre}</p>
            <p><strong>Rating:</strong> ⭐ ${item.rating}/5</p>
            <div class="card-buttons">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;
        library.appendChild(card);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    
    const newItem = {
        id: Date.now(),
        title: title.value.trim(),
        type: type.value,
        genre: genre.value.trim(),
        rating: rating.value
    };

    formData.push(newItem);
    localStorage.setItem("library-form", JSON.stringify(formData));
  
    form.reset();
    title.focus();

    filter.value = "all";
    sort.value = "none";
    search.value = "";

    displayCards();
});

library.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        const cardElement = event.target.closest(".card");
        const cardId = Number(cardElement.getAttribute("data-id"));

        formData = formData.filter(item => item.id !== cardId);

        localStorage.setItem("library-form", JSON.stringify(formData));
        filter.value = "all";
        sort.value = "none";
        search.value = "";

        displayCards();
    }
});

search.addEventListener("input", (event) => {
    const searchText = event.target.value.toLowerCase().trim();
    const filteredData = formData.filter(item => {
        return item.title.toLowerCase().includes(searchText);
    });

    displayCards(filteredData);
});

filter.addEventListener("change", (event) => {
    const selectedType = event.target.value;

    if (selectedType === "all") {
        displayCards(formData);
        return;
    }

    const filteredData = formData.filter(item => {
        return item.type === selectedType;
    });

    displayCards(filteredData);
});

sort.addEventListener("change", (event) => {
    const sortBy = event.target.value;
    let sortedData = [...formData];

    if (sortBy === "name-asc") {
        sortedData.sort((a, b) => a.title.localeCompare(b.title));
    } 
    else if (sortBy === "name-desc") {
        sortedData.sort((a, b) => b.title.localeCompare(a.title));
    } 
    else if (sortBy === "rating-desc") {
        sortedData.sort((a, b) => b.rating - a.rating);
    }

    displayCards(sortedData);
});

displayCards();

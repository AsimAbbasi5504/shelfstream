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
const itemImageInput = document.getElementById("item-image");
let formData = JSON.parse(localStorage.getItem("library-form")) || [];
let editItemId = null; 

function displayCards(dataList = formData) {
    library.innerHTML = "";
    dataList.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-id", item.id);
        card.style.backgroundImage = `url('${item.image}')`;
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
    
    if (editItemId !== null) {
        formData = formData.map(item => {
            if (item.id === editItemId) {
                return {
                    ...item, 
                    title: title.value.trim(),
                    type: type.value,
                    genre: genre.value.trim(),
                    rating: rating.value,
                    image: itemImageInput.value.trim() !== "" ? itemImageInput.value.trim() : item.image
                };
            }
            return item;
        });
        editItemId = null;
        submit.textContent = "Add to Library";
        submit.style.backgroundColor = "#2ecc71";
        submit.style.color = "white";

    } else {
        const userImage = itemImageInput.value.trim() !== "" 
            ? itemImageInput.value.trim() 
            : (type.value === "Movie" 
                ? "https://unsplash.com" 
                : "https://unsplash.com");

        const newItem = {
            id: Date.now(),
            title: title.value.trim(),
            type: type.value,
            genre: genre.value.trim(),
            rating: rating.value,
            image: userImage 
        };
        formData.push(newItem);
    }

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
        editItemId = null;
        submit.textContent = "Add to Library";
        submit.style.backgroundColor = "#2ecc71";
        submit.style.color = "white";
        form.reset();
        
        filter.value = "all";
        sort.value = "none";
        search.value = "";
        displayCards();
    }

    if (event.target.classList.contains("edit-btn")) {
        const cardElement = event.target.closest(".card");
        const cardId = Number(cardElement.getAttribute("data-id"));
        const itemToEdit = formData.find(item => item.id === cardId);

        if (itemToEdit) {
            title.value = itemToEdit.title;
            type.value = itemToEdit.type;
            genre.value = itemToEdit.genre;
            rating.value = itemToEdit.rating;
            itemImageInput.value = itemToEdit.image; 
            editItemId = cardId;
            submit.textContent = "Update Item";
            submit.style.backgroundColor = "#f1c40f"; 
            submit.style.color = "#333";
            title.focus();
        }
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

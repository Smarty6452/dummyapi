// Author: Rohit Bharti | 9013077
// Custom library for data handling and formatting

"use strict";

// Fetch data from DummyJSON API with error handling
async function fetchData(endpoint) {
    try {
        const response = await fetch(`https://dummyjson.com${endpoint}`);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Fetch error:", error.message);
        return null;
    }
}

// Add a new product (POST)
async function addProduct(product) {
    try {
        const response = await fetch("https://dummyjson.com/products/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error("Failed to add product");
        return await response.json();
    } catch (error) {
        console.error("Add product error:", error.message);
        return null;
    }
}

// Update a product (PUT)
async function updateProduct(id, product) {
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
        });
        if (!response.ok) throw new Error("Failed to update product");
        return await response.json();
    } catch (error) {
        console.error("Update product error:", error.message);
        return null;
    }
}

// Delete a product (DELETE)
async function deleteProduct(id) {
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to delete product");
        return await response.json();
    } catch (error) {
        console.error("Delete product error:", error.message);
        return null;
    }
}

// Format price to currency
function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

// Display products as cards with improved pagination
function displayProducts(products, container, page = 1, itemsPerPage = 6) {
    container.innerHTML = "";
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedProducts = products.slice(start, end);

    paginatedProducts.forEach(product => {
        const card = `
            <div class="card h-100 smart-card">
                <img src="${product.thumbnail || 'images/no-image.png'}" class="card-img-top" alt="${product.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">${formatPrice(product.price)} | ${product.category}</p>
                    <div class="mt-auto">
                        <button class="btn btn-primary btn-sm view-btn" data-id="${product.id}" data-bs-toggle="modal" data-bs-target="#productModal">View</button>
                        <button class="btn btn-warning btn-sm edit-btn" data-id="${product.id}" data-bs-toggle="modal" data-bs-target="#productModal">Edit</button>
                        <button class="btn btn-danger btn-sm delete-btn" data-id="${product.id}">Delete</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });

    // Improved Pagination
    const totalPages = Math.ceil(products.length / itemsPerPage);
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    // Previous button for custom pagination
    pagination.innerHTML += `
        <li class="page-item ${page === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" data-page="${page - 1}">«</a>
        </li>
    `;

    if (totalPages <= 5) {
        for (let i = 1; i <= totalPages; i++) {
            pagination.innerHTML += `
                <li class="page-item ${i === page ? "active" : ""}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        }
    } else {
        pagination.innerHTML += `
            <li class="page-item ${page === 1 ? "active" : ""}">
                <a class="page-link" href="#" data-page="1">1</a>
            </li>
        `;
        if (page > 3) pagination.innerHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        const startPage = Math.max(2, page - 1);
        const endPage = Math.min(totalPages - 1, page + 1);
        for (let i = startPage; i <= endPage; i++) {
            pagination.innerHTML += `
                <li class="page-item ${i === page ? "active" : ""}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        }
        if (page < totalPages - 2) pagination.innerHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        pagination.innerHTML += `
            <li class="page-item ${page === totalPages ? "active" : ""}">
                <a class="page-link" href="#" data-page="${totalPages}">${totalPages}</a>
            </li>
        `;
    }

    pagination.innerHTML += `
        <li class="page-item ${page === totalPages ? "disabled" : ""}">
            <a class="page-link" href="#" data-page="${page + 1}">»</a>
        </li>
    `;
}

// Populate category filter dropdown
function populateCategories(products, selectElement) {
    const categories = [...new Set(products.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        selectElement.appendChild(option);
    });
}
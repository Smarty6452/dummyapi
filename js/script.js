// Author: Rohit Bharti | 9013077
// Main script for interactivity and event handling

"use strict";

$(document).ready(() => {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    if (currentPage === "index.html") {
        // No JS needed for home page
    } else if (currentPage === "login.html") {
        setupAuth();
    } else if (currentPage === "dashboard.html") {
        checkAuth();
        loadDashboard();
        setupSidebar();
    } else if (currentPage === "details.html") {
        checkAuth();
        loadProductDetails();
    }
});

// Setup login/signup functionality
function setupAuth() {
    const $loginForm = $("#loginForm");
    const $signupForm = $("#signupForm");
    const $toggleAuth = $("#toggleAuth");
    const $authError = $("#authError");

    $loginForm.on("submit", (e) => {
        e.preventDefault();
        const email = $("#loginEmail").val().trim();
        const password = $("#loginPassword").val().trim();
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            sessionStorage.setItem("loggedInUser", email);
            window.location.href = "dashboard.html";
        } else {
            $authError.text("Invalid credentials").removeClass("d-none").hide().fadeIn(500);
        }
    });

    $signupForm.on("submit", (e) => {
        e.preventDefault();
        const email = $("#signupEmail").val().trim();
        const password = $("#signupPassword").val().trim();
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        if (users.some(u => u.email === email)) {
            $authError.text("Email already exists").removeClass("d-none").hide().fadeIn(500);
            return;
        }

        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Signup successful! Please login.");
        toggleForms();
    });

    $toggleAuth.on("click", (e) => {
        e.preventDefault();
        toggleForms();
    });

    function toggleForms() {
        $loginForm.toggleClass("d-none");
        $signupForm.toggleClass("d-none");
        $toggleAuth.text($loginForm.hasClass("d-none") ? "Already have an account? Login" : "Need an account? Signup");
        $authError.addClass("d-none");
    }
}

// Check if user is authenticated
function checkAuth() {
    const userEmail = sessionStorage.getItem("loggedInUser");
    if (!userEmail) {
        window.location.href = "login.html";
    } else {
        $("#userEmail").text(userEmail);
    }

    $("#logout").on("click", () => {
        sessionStorage.removeItem("loggedInUser");
    });
}

// Setup sidebar toggle
function setupSidebar() {
    const $sidebar = $("#sidebar");
    const $toggleBtn = $("#sidebarToggleBtn");
    const $collapseBtn = $("#sidebarCollapseBtn");

    $toggleBtn.on("click", function() {
        $sidebar.toggleClass("active");
    });

    $collapseBtn.on("click", function() {
        $sidebar.removeClass("active");
    });

    // Close sidebar when clicking outside on mobile
    $(document).on("click", function(e) {
        if ($sidebar.hasClass("active") && !$(e.target).closest("#sidebar").length && !$(e.target).closest("#sidebarToggleBtn").length) {
            $sidebar.removeClass("active");
        }
    });
}

// Load dashboard with products and interactivity
async function loadDashboard() {
    const $productCards = $("#productCards");
    const $searchInput = $("#search");
    const $categoryFilter = $("#categoryFilter");
    const $sortButton = $("#sortPrice");
    const $addProductForm = $("#addProductForm");
    const $errorMessage = $("#errorMessage");
    const $productImage = $("#productImage");
    const $imagePreview = $("#imagePreview");
    const $deleteImage = $("#deleteImage");
    const $modalContent = $("#modalContent");
    const $editForm = $("#editProductForm");
    const $saveEditBtn = $("#saveEditBtn");
    const $editImage = $("#editImage");
    const $editImagePreview = $("#editImagePreview");
    const $deleteEditImage = $("#deleteEditImage");
    const itemsPerPage = 6;
    let currentPage = 1;
    let allProducts = [];
    let uploadedImage = null;
    let editImage = null;

    $("#loading").removeClass("d-none");
    const data = await fetchData("/products?limit=0");
    $("#loading").addClass("d-none");

    if (!data || !data.products) {
        $errorMessage.text("Failed to load products").removeClass("d-none").hide().fadeIn(500);
        return;
    }

    allProducts = data.products;
    displayProducts(allProducts, $productCards[0], currentPage, itemsPerPage);
    populateCategories(allProducts, $categoryFilter[0]);

    // Sidebar navigation
    $(".menu-link").on("click", function() {
        $(".menu-link").removeClass("active");
        $(this).addClass("active");
        $(".dashboard-section").addClass("d-none");
        $(`#${$(this).data("section")}`).removeClass("d-none").hide().fadeIn(500);
    });

    // Filters and sorting
    $searchInput.on("input", () => applyFiltersAndSort());
    $categoryFilter.on("change", () => applyFiltersAndSort());

    let sortAsc = true;
    $sortButton.on("click", () => {
        sortAsc = !sortAsc;
        $sortButton.find("i").toggleClass("fa-sort-up fa-sort-down");
        applyFiltersAndSort();
    });

    // Pagination
    $("#pagination").on("click", ".page-link", function(e) {
        e.preventDefault();
        currentPage = parseInt($(this).data("page"));
        applyFiltersAndSort();
    });

    function applyFiltersAndSort() {
        let filtered = allProducts.filter(p => 
            p.title.toLowerCase().includes($searchInput.val().toLowerCase()) &&
            ($categoryFilter.val() === "" || p.category === $categoryFilter.val())
        );
        if (!sortAsc) filtered.sort((a, b) => b.price - a.price);
        else filtered.sort((a, b) => a.price - b.price);
        displayProducts(filtered, $productCards[0], currentPage, itemsPerPage);
    }

    // Image upload preview for Add Product
    $productImage.on("change", function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedImage = event.target.result;
                $imagePreview.html(`<img src="${uploadedImage}" alt="Product Preview">`);
                $deleteImage.removeClass("d-none").hide().fadeIn(300);
            };
            reader.readAsDataURL(file);
        }
    });

    // Delete image for Add Product
    $deleteImage.on("click", function() {
        uploadedImage = null;
        $imagePreview.empty();
        $productImage.val("");
        $deleteImage.addClass("d-none");
    });

    // Add product form submission
    $addProductForm.on("submit", async (e) => {
        e.preventDefault();
        const product = {
            title: $("#productTitle").val().trim(),
            price: parseFloat($("#productPrice").val()),
            category: $("#productCategory").val().trim(),
            thumbnail: uploadedImage
        };

        if (!product.title || isNaN(product.price) || product.price < 0 || !product.category || !product.thumbnail) {
            $errorMessage.text("All fields, including an image, are required").removeClass("d-none").hide().fadeIn(500);
            return;
        }

        $("#loading").removeClass("d-none");
        const newProduct = await addProduct(product);
        $("#loading").addClass("d-none");

        if (newProduct) {
            allProducts.push(newProduct);
            applyFiltersAndSort();
            $addProductForm[0].reset();
            $imagePreview.empty();
            $deleteImage.addClass("d-none");
            uploadedImage = null;
            alert("Product added successfully!");
        } else {
            $errorMessage.text("Failed to add product").removeClass("d-none").hide().fadeIn(500);
        }
    });

    // View product details in modal
    $productCards.on("click", ".view-btn", function() {
        const id = $(this).data("id");
        const product = allProducts.find(p => p.id === id);
        $modalContent.html(`
            <h2>${product.title}</h2>
            <img src="${product.thumbnail || 'images/no-image.png'}" alt="${product.title}" class="img-fluid rounded mb-3" style="max-width: 320px;">
            <p>${product.description || 'No description available'}</p>
            <p><strong>Price:</strong> ${formatPrice(product.price)}</p>
            <p><strong>Category:</strong> ${product.category}</p>
        `);
        $editForm.addClass("d-none");
        $saveEditBtn.addClass("d-none");
        $("#productModalLabel").text("View Product");
    });

    // Edit product in modal
    $productCards.on("click", ".edit-btn", function() {
        const id = $(this).data("id");
        const product = allProducts.find(p => p.id === id);
        $("#editTitle").val(product.title);
        $("#editPrice").val(product.price);
        $("#editCategory").val(product.category);
        editImage = product.thumbnail;
        $editImagePreview.html(`<img src="${editImage || 'images/no-image.png'}" alt="Edit Preview">`);
        $editForm.removeClass("d-none");
        $saveEditBtn.removeClass("d-none");
        $("#productModalLabel").text("Edit Product");
        $editImage.val(""); // Reset file input
        $deleteEditImage.toggleClass("d-none", !editImage);
    });

    // Image upload preview for Edit Product
    $editImage.on("change", function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                editImage = event.target.result;
                $editImagePreview.html(`<img src="${editImage}" alt="Edit Preview">`);
                $deleteEditImage.removeClass("d-none").hide().fadeIn(300);
            };
            reader.readAsDataURL(file);
        }
    });

    // Delete image for Edit Product
    $deleteEditImage.on("click", function() {
        editImage = null;
        $editImagePreview.empty();
        $editImage.val("");
        $deleteEditImage.addClass("d-none");
    });

    // Save edited product
    $editForm.on("submit", async (e) => {
        e.preventDefault();
        const id = $productCards.find(".edit-btn:focus").data("id");
        const product = {
            title: $("#editTitle").val().trim(),
            price: parseFloat($("#editPrice").val()),
            category: $("#editCategory").val().trim(),
            thumbnail: editImage || undefined
        };

        if (!product.title || isNaN(product.price) || product.price < 0 || !product.category) {
            $errorMessage.text("All fields are required").removeClass("d-none").hide().fadeIn(500);
            return;
        }

        $("#loading").removeClass("d-none");
        const updatedProduct = await updateProduct(id, product);
        $("#loading").addClass("d-none");

        if (updatedProduct) {
            const index = allProducts.findIndex(p => p.id === id);
            allProducts[index] = updatedProduct;
            applyFiltersAndSort();
            $("#productModal").modal("hide");
            alert("Product updated successfully!");
        } else {
            $errorMessage.text("Failed to update product").removeClass("d-none").hide().fadeIn(500);
        }
    });

    // Delete product
    $productCards.on("click", ".delete-btn", async function() {
        const id = $(this).data("id");
        if (confirm("Are you sure you want to delete this product?")) {
            $("#loading").removeClass("d-none");
            const result = await deleteProduct(id);
            $("#loading").addClass("d-none");

            if (result) {
                allProducts = allProducts.filter(p => p.id !== id);
                applyFiltersAndSort();
                alert("Product deleted successfully!");
            } else {
                $errorMessage.text("Failed to delete product").removeClass("d-none").hide().fadeIn(500);
            }
        }
    });
}

// Load product details with review form
async function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const $details = $("#productDetails .card-body");
    const $reviewForm = $("#reviewForm");

    $("#loading").removeClass("d-none");
    const product = await fetchData(`/products/${id}`);
    $("#loading").addClass("d-none");

    if (!product) {
        $details.html("<p class='text-danger'>Product not found</p>");
        return;
    }

    $details.html(`
        <h2>${product.title}</h2>
        <img src="${product.thumbnail || 'images/no-image.png'}" alt="${product.title}" class="img-fluid rounded mb-3" style="max-width: 300px;">
        <p>${product.description}</p>
        <p><strong>Price:</strong> ${formatPrice(product.price)}</p>
        <p><strong>Category:</strong> ${product.category}</p>
    `).hide().fadeIn(500);

    // Star rating interaction
    $(".rating i").on("click", function() {
        const rating = $(this).data("value");
        $(".rating i").removeClass("active");
        $(".rating i").each(function() {
            if ($(this).data("value") <= rating) $(this).addClass("active");
        });
    });

    // Review form submission
    $reviewForm.on("submit", (e) => {
        e.preventDefault();
        const name = $("#reviewerName").val().trim();
        const text = $("#reviewText").val().trim();
        const rating = $(".rating i.active").length;

        if (!name || !text || rating === 0) {
            alert("Please fill all fields and select a rating");
            return;
        }

        alert(`Review by ${name}: ${text} (Rating: ${rating}/5)`);
        $reviewForm[0].reset();
        $(".rating i").removeClass("active");
    });
}
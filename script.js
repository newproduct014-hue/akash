// ========================================
// PROJECT PUNEET
// PRODUCT SEARCH
// ========================================


// ----------------------------------------
// SAMPLE PRODUCT DATA
// ----------------------------------------
// Temporary data only.
// Later this will come from IndiaMART API.

const products = [

    {
        name: "Cotton Carry Bags",
        supplier: "ABC Packaging Industries",
        location: "Delhi, India",
        moq: "500 Pieces",
        category: "Bags",
        description: "Reusable cotton bags suitable for retail and promotional requirements.",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c"
    },

    {
        name: "Canvas Shopping Bags",
        supplier: "Green Bag Manufacturers",
        location: "Mumbai, India",
        moq: "1000 Pieces",
        category: "Bags",
        description: "Durable canvas shopping bags available in bulk quantities.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363"
    },

    {
        name: "Printed Cotton Bags",
        supplier: "Premium Print Solutions",
        location: "Ahmedabad, India",
        moq: "500 Pieces",
        category: "Bags",
        description: "Custom printed cotton bags for brands and promotional use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },

    {
        name: "Jute Shopping Bags",
        supplier: "Eco Products India",
        location: "Kolkata, India",
        moq: "1000 Pieces",
        category: "Bags",
        description: "Eco-friendly jute bags for retail and corporate requirements.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
    }

];


// ----------------------------------------
// GET HTML ELEMENTS
// ----------------------------------------

const searchButton =
    document.getElementById("searchButton");

const searchInput =
    document.getElementById("searchInput");

const searchResults =
    document.getElementById("searchResults");

const resultsTitle =
    document.getElementById("resultsTitle");

const resultsSubtitle =
    document.getElementById("resultsSubtitle");

const productGrid =
    document.getElementById("productGrid");


// ----------------------------------------
// SEARCH BUTTON
// ----------------------------------------

searchButton.addEventListener("click", function () {

    performSearch();

});


// ----------------------------------------
// PRESS ENTER TO SEARCH
// ----------------------------------------

searchInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        performSearch();

    }

});


// ----------------------------------------
// SEARCH FUNCTION
// ----------------------------------------

function performSearch() {

    const searchTerm =
        searchInput.value.trim().toLowerCase();


    // ----------------------------------------
    // EMPTY SEARCH
    // ----------------------------------------

    if (searchTerm === "") {

        alert(
            "Please enter a product or supplier name."
        );

        searchInput.focus();

        return;

    }


    // ----------------------------------------
    // FILTER PRODUCTS
    // ----------------------------------------

    const filteredProducts =
        products.filter(function (product) {

            return (

                product.name
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                product.supplier
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                product.category
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                product.description
                    .toLowerCase()
                    .includes(searchTerm)

            );

        });


    // ----------------------------------------
    // UPDATE HEADING
    // ----------------------------------------

    resultsTitle.textContent =
        'Search Results for "' +
        searchInput.value.trim() +
        '"';


    // ----------------------------------------
    // SHOW RESULTS
    // ----------------------------------------

    searchResults.style.display = "block";


    // ----------------------------------------
    // CLEAR OLD RESULTS
    // ----------------------------------------

    productGrid.innerHTML = "";


    // ----------------------------------------
    // NO RESULTS
    // ----------------------------------------

    if (filteredProducts.length === 0) {

        resultsSubtitle.textContent =
            "No matching products found. Try another search.";

        return;

    }


    // ----------------------------------------
    // RESULT COUNT
    // ----------------------------------------

    resultsSubtitle.textContent =
        filteredProducts.length +
        " products found";


    // ----------------------------------------
    // DISPLAY PRODUCTS
    // ----------------------------------------

    filteredProducts.forEach(function (product) {

        const productCard =
            document.createElement("div");


        productCard.className =
            "product-card";


        productCard.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <div class="product-content">

                <div class="product-category">
                    ${product.category}
                </div>

                <h3>
                    ${product.name}
                </h3>

                <p class="supplier">
                    Supplier:
                    <strong>${product.supplier}</strong>
                </p>

                <p>
                    ${product.description}
                </p>

                <div class="product-details">

                    <span>
                        📍 ${product.location}
                    </span>

                    <span>
                        MOQ: ${product.moq}
                    </span>

                </div>


                <!-- REQUEST QUOTE BUTTON -->

                <button
                    class="supplier-button"
                    onclick="requestQuote('${product.name.replace(/'/g, "\\'")}')"
                >
                    Request Quote →
                </button>

            </div>

        `;


        productGrid.appendChild(productCard);

    });


    // ----------------------------------------
    // SCROLL TO RESULTS
    // ----------------------------------------

    searchResults.scrollIntoView({

        behavior: "smooth"

    });

}


// ----------------------------------------
// REQUEST QUOTE
// ----------------------------------------
// Saves the selected product and opens
// the procurement requirement form.

function requestQuote(productName) {


    // Save selected product

    localStorage.setItem(
        "selectedProduct",
        productName
    );


    // Open procurement form

    window.location.href =
        "procurement-form.html";

}
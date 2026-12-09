
fetch("../../data/products.json")
    .then(response => response.json())
    .then(data => {

        const container = document.getElementById("container");

        container.innerHTML = "";

        data.products.forEach(product => {

            container.innerHTML += `
                <div class="card border border-[0.5px] border-[#a0a4a9] p-[25px] h-[545px] flex flex-col">

                    <!-- Product Image -->
                    <div class="card-image w-full h-[200px] flex items-center justify-center shrink-0">
                        <img
                            class="max-w-[75%] max-h-full object-contain"
                            src="${product.image}"
                            alt="${product.name}"
                        >
                    </div>

                    <!-- Product Name -->
                    <div class="card-name w-full h-[85px] mt-[20px] text-[20px] overflow-hidden shrink-0">
                        ${product.name}
                    </div>

                    <!-- Product Rating -->
                    <div class="card-score w-full h-[30px] flex items-center gap-x-[8px] shrink-0">
                        <img
                            class="w-[120px] h-[25px] object-contain"
                            src="${product.ratingImage}"
                            alt="Rating"
                        >
                        <span class="text-[16px] text-[#2f7dca]">
                            ${product.rating.count}
                        </span>
                    </div>

                    <!-- Product Price -->
                    <div class="card-price w-full h-[35px] mt-[10px] text-[20px] font-bold shrink-0">
                        $${Number(product.price).toFixed(2)}
                    </div>

                    <!-- Quantity -->
                    <div class="card-quantity w-full h-[35px] mt-[10px] shrink-0">
                        <select class="border border-black rounded-lg w-fit h-fit p-1 bg-white">
                            ${Array.from({ length: 10 }, (_, i) =>
                                `<option value="${i + 1}">${i + 1}</option>`
                            ).join("")}
                        </select>
                    </div>

                    <!-- Add to Cart -->
                    <button
                        class="card-add w-full h-[40px] mt-auto shrink-0 rounded-[30px] bg-[#FFD812] text-center leading-[35px] hover:brightness-95 hover:cursor-pointer transition-all duration-[30ms]"
                        onclick="add(this)"
                    >
                        Add to Cart
                    </button>

                </div>
            `;

        });

    })
    .catch(error => {
        console.error("Error loading products:", error);
    });


let productsSelected = [];

function add(button) {

    let card = button.closest(".card");

    let itemName = card.querySelector(".card-name").innerText;
    let itemPrice = card.querySelector(".card-price").innerText;
    let itemQuantity = card.querySelector(".card-quantity select").value;

    productsSelected.push({
        name: itemName,
        price: itemPrice,
        quantity: Number(itemQuantity)
    });

    document.querySelector(".itemCount").innerHTML = productsSelected.length;

    console.log(productsSelected);
}

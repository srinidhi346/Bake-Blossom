const products = [
    {name: "Chocolate Cake", price: 499, description: "Chocolate cake", image: "chocolate.jpg", category: "Cake"},
    {name: "Red Velvet Cake", price: 599, description: "Creamy cake", image: "redvelvet.jpg", category: "Cake"},
    {name: "Cupcakes", price: 99, description: "Sweet cupcakes", image: "cupcake.jpg", category: "Cupcake"},
    {name: "Cookies", price: 149, description: "Crunchy cookies", image: "cookies.jpg", category: "Cookies"},
    {name: "Brownies", price: 129, description: "Chocolate brownies", image: "brownies.jpg", category: "Brownies"},
    {name: "Donuts", price: 79, description: "Sweet donuts", image: "donuts.jpg", category: "Donuts"}
];

for (let i = 0; i < products.length; i++) {
    let p = products[i];

    document.getElementById("product-list").innerHTML += `
        <article class="product">
            <img src="images/${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p>Rs.${p.price}</p>
            <button class="add-cart">Add to Cart</button>
        </article>
    `;
}
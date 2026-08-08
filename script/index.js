function loadcategories() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((response) => response.json())
    .then((data) => displaycategories(data.categories));
}
function displaycategories(categories) {
  const categoryContainer = document.getElementById("category-container");

  for (let cat of categories) {
    const categorydiv = document.createElement("div");
    categorydiv.innerHTML = `
    <button class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white ">${cat.category}</button>`;
    categoryContainer.append(categorydiv);
  }
}

loadcategories();

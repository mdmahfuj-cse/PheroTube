function loadcategories() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((response) => response.json())
    .then((data) => displaycategories(data.categories));
}

function loadVideos(){
    fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((response) => response.json())
    .then((data) => displayVideos(data.videos));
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


function displayVideos(videos) {
  const videoContainer = document.getElementById("video-container");
  videos.forEach(video=> {
    const videocard = document.createElement("div");
    videocard.innerHTML = `
    <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    `
    videoContainer.append(videocard);
  })

}

loadcategories();

loadVideos();

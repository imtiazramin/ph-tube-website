const showLoader=()=>{
  document.getElementById("loader").classList.remove("hidden")
  document.getElementById("video-contanier").classList.add("hidden")
}
const hideLoader=()=>{
  document.getElementById("loader").classList.add("hidden")
  document.getElementById("video-contanier").classList.remove("hidden")
}



function removeActiveClass(){
  const activeClass=document.getElementsByClassName("active")
  for(let btn of activeClass){
    btn.classList.remove("active")
  }
}

function lodeCategories(){
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then(res=>res.json())
    .then(data=>{
      
      
      dispiayCategories(data.categories)}
    )
}

function dispiayCategories(category){
  
    const categoryContanier=document.getElementById("category-contanier")
    for(let cat of category){
        // console.log(cat)
    const categoryDiv=document.createElement("div")
    categoryDiv.innerHTML=`
    <button id="btn-${cat.category_id}" class="btn btn-sm hover:bg-red-500 hover:text-white"  onclick="lodeVideoCetagory(${cat.category_id})">${cat.category}</button>
    `;
    categoryContanier.append(categoryDiv)}
    
}



function lodeVideo(searchText = ""){
  showLoader()
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
    .then(response=>response.json())
    .then(data=>{
      removeActiveClass();
      document.getElementById("btn-all").classList.add("active")
      displayVideos(data.videos)})
}

const displayVideos=(videos)=>{
    const videoContanier=document.getElementById("video-contanier")
    videoContanier.innerHTML="";

if(videos.length===0){
  videoContanier.innerHTML=`
  <div class="col-span-full py-20">
        <img class=" mx-auto" src="assets/Icon.png" alt="">
        <h2 class="text-3xl font-bold text-center">Oops!! Sorry, There is no content here</h2>
    </div>
  `
  hideLoader()
  return;
}

    videos.forEach((video) => {
        // console.log(video)

        const videoDiv=document.createElement("div")
        videoDiv.innerHTML=`
        
       <div class="card bg-base-100 ">
  <figure class="relative">
    <img class="w-full h-[250px] object-cover"
      src="${video.thumbnail}"
      alt="Shoes" />
      <span class="absolute bottom-2 right-2 text-white bg-black px-2 text-sm rounded-md ">3hrs 56 min ago</span>
  </figure>
  <div class="flex gap-3 px-0 py-5 ">
      
    <div class="forfile">
        <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-8 rounded-full ring-2 ring-offset-2">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>
    </div>


    <div class="intro">
        <h2>${video.title}</h2>
        <h3 class="flex gap-2 text-gray-400">${video.authors[0].profile_name}
        ${video.authors[0].verified== true ? `<img  class="w-6" src="https://img.icons8.com/?size=100&id=98A4yZTt9abw&format=png&color=000000" alt="">` : ``}
        </h3>
        <p class="flex gap-2 text-gray-400 ">${video.others.views} views</p>
    </div>

        `;
        videoContanier.append(videoDiv)
    });
    hideLoader()
}

const lodeVideoCetagory=(id)=>{
  showLoader()
  const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`
  console.log(url)
  fetch(url)
  .then(res=>res.json())
  .then(data=>{
     removeActiveClass();
     
    const clickedButton=document.getElementById(`btn-${id}`)
    clickedButton.classList.add("active")
    displayVideos(data.category)})
    
}

document.getElementById("search-input").addEventListener("keyup",(e)=>{
  const input=e.target.value;
 lodeVideo(input)
})

lodeCategories()

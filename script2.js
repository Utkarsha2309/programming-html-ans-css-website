let banners = document.querySelectorAll(".banner-slide");
let index = 0;

setInterval(() => {
  banners[index].classList.remove("active");
  index = (index + 1) % banners.length;
  banners[index].classList.add("active");
}, 3000);
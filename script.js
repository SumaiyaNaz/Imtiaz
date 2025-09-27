// Background slider logic
  const images = document.querySelectorAll('.navbar-background img');
  let currentIndex = 0;

  setInterval(() => {
    images[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add('active');
  }, 5000); // Change image every 5 seconds

document.querySelector(".menu-toggle").addEventListener("click", function() {
    document.querySelector(".navbar").classList.toggle("active");
  })
    
//Links of footer will open in new tab
let fotterLinks = document.querySelectorAll('footer a')
fotterLinks.forEach(link => {
    link.setAttribute('target','_blank');
    console.log(link)
});
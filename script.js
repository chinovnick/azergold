document.querySelector('.lang-btn').addEventListener('click', function () {
    this.classList.toggle('active');
    document.querySelector('.lang').classList.toggle('active');
}); 

document.querySelector('.catalog-btn').addEventListener('click', function () {
    this.classList.toggle('active');
    document.querySelector('.catalog-menu').classList.toggle('active');
});



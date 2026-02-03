// Hiệu ứng đổi màu Navbar khi cuộn chuột
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#003d7a'; // Đậm hơn khi cuộn
        navbar.style.padding = '10px 10%';
    } else {
        navbar.style.background = '#0056b3';
        navbar.style.padding = '20px 10%';
    }
});

// Thông báo chào mừng
console.log("Chào mừng đồng môn đến với Vovinam Việt Võ Đạo!");
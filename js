

// For top nav dissapearance on scroll

let lastScrollTop = 0;
let navbar = document.getElementById('navbar');

window.addEventListener("scroll", function(){
	let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
	if (scrollTop > lastScrollTop){
		navbar.style.top="-120px";
	} else {
		navbar.style.top="0";
	}
	lastScrollTop = scrollTop;
});


// Code for toggle navigation

window.onload = function(){
	const menu_btn = document.querySelector('.stack_menu');
	const nav_menu = document.querySelector('.nav_container');

	menu_btn.addEventListener('click', function() {
		menu_btn.classList.toggle('is_active');
		nav_menu.classList.toggle('is_active');
	});
};

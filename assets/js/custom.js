// Countdown Timer JS !! //
const newDate = new Date('01-01-2025 00:00:00').getTime()
const countdown = setInterval(() =>{
  
const date = new Date().getTime()
const diff = newDate - date

const month =  Math.floor((diff % (1000 * 60 * 60 * 24 * (365.25 / 12) * 365)) / (1000 * 60 * 60 * 24 * (365.25 / 12)))
const days = Math.floor(diff % (1000 * 60 * 60 * 24 * (365.25 / 12)) / (1000 * 60 * 60 * 24))
const hours =  Math.floor(diff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60))
const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      document.querySelector(".seconds").innerHTML = seconds < 10 ? '0' + seconds : seconds
      document.querySelector(".minutes").innerHTML = minutes < 10 ? '0' + minutes :minutes
      document.querySelector(".hours").innerHTML = hours < 10 ? '0' + hours : hours
      document.querySelector(".days").innerHTML = days < 10 ? '0' + days : days
    //   document.querySelector(".months").innerHTML = month < 10 ? '0' + month : month

if(diff <= 0){
  clearInterval(countdown)
        document.querySelector(".countdown").innerHTML = 'Happy Birthday Ahmed'
}

}, 1000)


// testimonials js!! //
$('.js-testimonials-slider').slick({
  dots: false,
  infinite: true,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow: '<button type="button" class="slick-prev"><i class="fa-solid fa-arrow-left"></i></button>',
  nextArrow: '<button type="button" class="slick-next"><i class="fa-solid fa-arrow-right"></i></button>',
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});


// Company Logo Slider !! --//
mobileOnlySlider(".company-logo-wrap", true, false, 767);

function mobileOnlySlider($slidername, $dots, $arrows, $breakpoint) {
	var slider = $($slidername);
	var settings = {
		mobileFirst: true,
		dots: $dots,
    slidesToShow: 2,
		arrows: $arrows,
    autoplay: true,
    autoplaySpeed: 1500,
		responsive: [
			{
				breakpoint: $breakpoint,
				settings: "unslick"
			}
		]
	};

	slider.slick(settings);

	$(window).on("resize", function () {
		if ($(window).width() > $breakpoint) {
			return;
		}
		if (!slider.hasClass("slick-initialized")) {
			return slider.slick(settings);
		}
	});
} // Mobile Only Slider



// Product Gallery Slider JS //
$(function() {
  $('.product-gallery-wrapper').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    mobileFirst: true,
    autoplay: true,
    autoplaySpeed: 1800,
    arrows: false,
    infinite: true,
    dots: true,
    responsive: [
          {
            breakpoint: 767,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              dots: true
            }
          },
          {
            breakpoint: 1000,
            settings: 'unslick'
          }
      ]
  });

  $(window).on('resize', function() {
      $('.product-gallery-wrapper').slick('resize');
  });
});


// Product Gallery Active Class JS //
$('.product-gallery-col').on('mouseenter', function(){
  $(this).addClass('active').siblings().removeClass('active');
});


// Mobile Header & Toggle Button JS!! //
const burgAnimation = () =>{
  var burger = document.querySelector('.svgburg');
  var path1 = document.querySelector('.path1');
  var path2 = document.querySelector('.path2');
  var mline = document.querySelector('.mline');
  var mobileMenu = document.querySelector('.menu-bar');
  var headerOverlay = document.querySelector('.overlay');
  burger.addEventListener('click',() =>{  
    burger.classList.toggle("active");
    path1.classList.toggle('cross');
    path2.classList.toggle('cross');
    mline.classList.toggle('hide');
    mobileMenu.classList.toggle('show');
    headerOverlay.classList.toggle('show');
  }
)}
burgAnimation();

function overlayClick() {
  $(document).ready(function() {
    $(".overlay").click(function() {
      $(this).removeClass("show");
      $(".menu-bar").removeClass("show");
      $(".svgburg").removeClass("active");
      $(".path1, .path2").removeClass("cross");
      $(".mline").removeClass("hide");
    })
  })
}
overlayClick();


// SignIn Popup JS //
function signInPopup() {
  $(document).ready(function() {
    $(".singIn-btn").click(function() {
      $(".signIn-popup").toggleClass("show");
    })
  
    $("#close-popup").click(function() {
      $(".signIn-popup").removeClass("show");
    })
  })
}signInPopup();


// ======== Header With Dropdown Menu ======== //
(function($) { 
  $(function() { 
    $('nav .menu-bar .menu-link span:not(:only-child)').click(function(e) {
      $(this).toggleClass("active");
      $(this).siblings('.dropdown__menu').toggle();
      $('.dropdown').not($(this).siblings()).hide();
      e.stopPropagation();
    });

    // ======== Click Any Where Hide Dropdown Menu not Working ======== //
    // $('html').click(function() {
    //   $('.dropdown__menu').hide();
    // });
  }); 
})(jQuery);

// ========== Language & Usd Dropdown JS ========== //
$(document).ready(function() {
  $('.dropdown-wrap').on('click', function(){
    $(this).toggleClass('active').siblings().removeClass('active');
  });

  $('.dropdown-wrap').focusout(function () {
    $(this).removeClass('active');
  });
})


// =============== Sticky Navbar JS ============= //
window.onscroll = function () {
  var header = document.querySelector(".main-nav");
  if (window.pageYOffset > 150) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
};


// Shoping Cart Sidebar JS //
function shopingCart() {
  $(document).ready(function() {
    $(".cart-wrapper a").click(function() {
      $(".shoping-cart").addClass("show");
      $(".overlay").addClass("show");
    });

    $(".close-cart").click(function() {
      $(".shoping-cart, .overlay").removeClass("show");
    });

    $(".overlay").click(function() {
      $(this).removeClass("show");
      $(".shoping-cart").removeClass("show");
    })
  })
}shopingCart();


// Password Show Hide JS //
$(".toggle-password").click(function() {

  $(this).toggleClass("fa-eye fa-eye-slash");
  var input = $($(this).attr("toggle"));
  if (input.attr("type") == "password") {
    input.attr("type", "text");
  } else {
    input.attr("type", "password");
  }
});


// ======= Page Loader JS ======= //
function pageLoader () {
  
document.addEventListener("DOMContentLoaded", function () {
	const counter3 = document.querySelector(".counter-3");

	for (let i = 0; i < 2; i++) {
		for (let j = 0; j < 10; j++) {
			const div = document.createElement("div");
			div.className = "num";
			div.textContent = j;
			counter3.appendChild(div);
		}
	}
	const finalDiv = document.createElement("div");
	finalDiv.className = "num";
	finalDiv.textContent = "0";
	counter3.appendChild(finalDiv);

	function animate(counter, duration, delay = 0) {
		const numHeight = counter.querySelector(".num").clientHeight;
		const totalDistance =
			(counter.querySelectorAll(".num").length - 1) * numHeight;

		gsap.to(counter, {
			y: -totalDistance,
			duration: duration,
			delay: delay,
			ease: "power2.inOut"
		});
	}

	animate(counter3, 5);
	animate(document.querySelector(".counter-2"), 6);
	animate(document.querySelector(".counter-1"), 2, 4);
});

gsap.to(".digit", {
	top: "-150px",
	stagger: {
		amount: 0.25
	},
	delay: 6,
	duration: 1,
	ease: "power4.inOut"
});

gsap.from(".loader-1", {
	width: 0,
	duration: 6,
	ease: "power2.inOut"
});

gsap.from(".loader-2", {
	width: 0,
	duration: 6,
	delay: 1.9,
	ease: "power2.inOut"
});

gsap.to(".loader", {
	background: "none",
	delay: 6,
	duration: 0.1
});

gsap.to(".loader-1", {
	rotate: 90,
	y: -50,
	duration: 0.5,
	delay: 6
});

gsap.to(
	".loader-2",
	{
		x: -75,
		y: 75,
		duration: 0.5
	},
	"<"
);

gsap.to(".loader", {
	scale: 40,
	duration: 1,
	delay: 7,
	ease: "power2.inOut"
});

gsap.to(".loader", {
	rotate: 45,
	y: 500,
	x: 2000,
	duration: 1,
	delay: 7,
	ease: "power2.inOut"
});

gsap.to(".loading-screen", {
	opacity: 0,
	duration: 0.5,
	delay: 7.5,
	ease: "power1.inOut"
});

gsap.to(".bg-text", {
	opacity: 0,
	duration: 0.5,
  scale: 0.5,
	delay: 5.6,
	ease: "power1.inOut"
});

gsap.to("h1", 1.5, {
	delay: 7,
	y: 1,
	ease: "power4.inOut",
	stagger: {
		amount: 0.1
	}
});
}pageLoader();


// ======= Ecobazar Logo Carausel JS ======= //
$(function () {
  $('.ecobazar-logo-slider').slick({
    autoplay: true,
    autoplaySpeed: 0,
    speed: 4000,
    arrows: false,
    swipe: false,
    infinite: true,
    slidesToShow: 9,
    cssEase: 'linear',
    pauseOnFocus: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1023,
        settings: {
          slidesToShow: 4,
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
        }
      }
    ]
  });
});


// ====== Filter Option DropDown JS... ====== //
jQuery(function ($) {
  $('.toggle-title').on('click', function () {
    $(this).next().slideToggle(200);
    $(this).toggleClass('active', 200);
  });
});



/* ====== Sort By Select Box JS... ====== */
function sortByselectBox () {
  $('.select-box').click(function () {
    $(this).attr('tabindex', 1).focus();
    $(this).toggleClass('active');
    $(this).find('.select-menu').slideToggle(300);
  });
  
  $('.select-box').focusout(function () {
    $(this).removeClass('active');
    $(this).find('.select-menu').slideUp(300);
  });
  
  $('.select-box .select-menu li').click(function () {
    $(this).parents('.select-box').find('span').text($(this).text());
    $(this).parents('.select-box').find('input').attr('value', $(this).attr('id'));
  });
}sortByselectBox();


// ====== Our Team Slider JS... ====== //
$('.js-team-slider').slick({
  dots: false,
  arrows: true,
  infinite: true,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 1,
  prevArrow: '<button type="button" class="slick-prev"><i class="fa-solid fa-arrow-left"></i></button>',
  nextArrow: '<button type="button" class="slick-next"><i class="fa-solid fa-arrow-right"></i></button>',
  responsive: [
    {
      breakpoint: 1023,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false
      }
    },
    {
      breakpoint: 766,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});


// Counter On Scroll JS... //
var counted = 0;
$(window).scroll(function() {

  var oTop = $('#counter').offset().top - window.innerHeight;
  if (counted == 0 && $(window).scrollTop() > oTop) {
    $('.count').each(function() {
      var $this = $(this),
        countTo = $this.attr('data-count');
      $({
        countNum: $this.text()
      }).animate({
          countNum: countTo
        },

        {

          duration: 3500,
          easing: 'swing',
          step: function() {
            $this.text(Math.floor(this.countNum));
          },
          complete: function() {
            $this.text(this.countNum);
            //alert('finished');
          }

        });
    });
    counted = 1;
  }
});


// ====== Instagram Image Slider JS ====== //
$(function() {
  $('.social-media-wrap').slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    mobileFirst: true,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    infinite: true,
    dots: true,
    responsive: [
          {
            breakpoint: 767,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              dots: true
            }
          },
          {
            breakpoint: 1000,
            settings: 'unslick'
          }
      ]
  });

  $(window).on('resize', function() {
      $('.product-gallery-wrapper').slick('resize');
  });
});
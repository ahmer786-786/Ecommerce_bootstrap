// flash slider
$(document).ready(function () {
  $(".flash-sale-slider").slick({
    arrows: false, // disable default arrows
    infinite: false,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });

  // Custom next button click handler
  $(".next").click(function () {
    $(".flash-sale-slider").slick("slickNext"); // Call slickNext() method
  });

  // Custom previous button click handler
  $(".prev").click(function () {
    $(".flash-sale-slider").slick("slickPrev"); // Call slickPrev() method
  });
});

// browse slider

$(document).ready(function () {
  $(".browse-slider").slick({
    arrows: false, // disable default arrows
    infinite: false,
    speed: 300,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 450,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });

  // Custom next button click handler
  $(".next").click(function () {
    $(".browse-slider").slick("slickNext"); // Call slickNext() method
  });

  // Custom previous button click handler
  $(".prev").click(function () {
    $(".browse-slider").slick("slickPrev"); // Call slickPrev() method
  });
});


// explore slider
$(document).ready(function () {
  $(".explore-sale-slider-1,.explore-sale-slider-2").slick({
    arrows: false, // disable default arrows
    infinite: false,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    // rows:2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });

  // Custom next button click handler
  $(".next").click(function () {
    $(".explore-sale-slider-1,.explore-sale-slider-2").slick("slickNext"); // Call slickNext() method
  });

  // Custom previous button click handler
  $(".prev").click(function () {
    $(".explore-sale-slider-1,.explore-sale-slider-2").slick("slickPrev"); // Call slickPrev() method
  });
});





$('.testimonial').slick({
  dots: true,
  arrows:false,
  infinite: false,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 2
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

let productImageContainer=document.querySelectorAll(".product-right-container");
let mainImage=document.querySelector(".main-image");
productImageContainer.forEach((btn,index)=>{
  btn.addEventListener("click",()=>{
    let temp=mainImage.src;
    let productImage=btn.querySelector("img").src;
    mainImage.src= `${productImage}`;
    btn.querySelector("img").src=`${temp}`
  })
})



if($('.TabsMainSection').length > 0 ){
  $(".TabsMainSection").each(function(){
    $('.TabsMainSection .TabList li:first-child').addClass('current');
    $('.TabsMainSection .TabContent:first-child').addClass('active');
    $('.TabsMainSection .TabList li').on('click',function(e){
      e.preventDefault();
      var currLink = $(this);
      $(this).addClass('current').siblings("li").removeClass('current');
      var navi = $(this).attr('data-name');
      $(this).closest('.TabsMainSection').find('.TabContent').removeClass('active');
      $(this).closest('.TabsMainSection').find('div.'+navi).addClass('active');
    });
  });
}


// for account page

//getting elements

let pageLink = document.querySelectorAll(".account-link");
let profileBtn = document.querySelectorAll(".Dashboard");
let orderBtn = document.querySelectorAll(".Users");
let addressBtn = document.querySelectorAll(".allOrders");
let cancelBtn = document.querySelectorAll(".addProduct");
let content = document.querySelectorAll(".content");


console.log(pageLink,profileBtn,content)

// applying styling on  click on specific button
pageLink.forEach((link) => {
  link.addEventListener("click", () => {
    pageLink.forEach((link) => {
      link.classList.remove("link-active");
    });
    link.classList.add("link-active");
  });
});

//function to show content
function show(contentName) {
  content.forEach((cont) => {
    cont.classList.add("hide");
    cont.classList.remove("show");
  });

  const divToShow = document.getElementById(contentName);
  divToShow.classList.remove("hide");
  divToShow.classList.remove("show");
}

jQuery(document).ready(function( $ ) {
  $('body').click(function () {
    if( $(".toggle-mnu").hasClass("on") ){
      $(".toggle-mnu").removeClass("on");
      $(".top-mnu").fadeOut();
    }
  });


  $(".top-mnu").click(function (e) {
    e.stopPropagation();
  });


  $('.burger').click(function () {
    $(this).toggleClass('burger-open');
    $('body').toggleClass("body-open");
    $('.header__col').toggleClass("open");    
  });

  // Функция для управления cookie-уведомлением
  const $cookieBanner = $('.cookies');
  const $acceptButton = $('.cookies__btn');
  const STORAGE_KEY = 'cookie_consent_accepted_terra';

  if (!localStorage.getItem(STORAGE_KEY)) {
    setTimeout(() => {
      $cookieBanner.addClass('show');
    }, 500);
  }

  $acceptButton.on('click', function() {
    $cookieBanner.removeClass('show');
    localStorage.setItem(STORAGE_KEY, 'true');
  });

  $('.accept__close').click(function () {
    $('.cookies').removeClass('show');
  });


  $('.projects__filter').on('click', function(e) {
    e.preventDefault();

    const filter = $(this).data('filter');

    $('.projects__filter').removeClass('active');
    $(this).addClass('active');

    $('.project').each(function() {
      const category = $(this).data('category');

      if (filter === 'all' || category === filter) {
        $(this).stop(true, true).slideDown(300);
      } else {
        $(this).stop(true, true).slideUp(300);
      }
    });
  });


  function popup(openLink, windowEl, closeEl) {  
    $(openLink).click(function(e) {
      e.preventDefault();
      $(windowEl).fadeIn();
      $('body').addClass('ohi');
    });
    $(closeEl).click(function(e) {
      e.preventDefault();
      $(windowEl).fadeOut();
      $('body').removeClass('ohi');
    });
    $('.modal-overlay').click(function () {
      $(this).fadeOut();
      $('body').removeClass('ohi');
    });
    $('.modal-form__block').click(function (e) {
      e.stopPropagation();  
    });
    
  }
  
  popup('.btn-js-1', '.modal-overlay_1', '.modal-close_1');

  $(".tel").mask("+ 7 (999)-999-99-99");


  $(window).scroll(function(){
    var wt = $(window).scrollTop();  
    var wh = $(window).height();    
    if (wt > 600) {
      $('.serv-arr-up').show(400);
    }
    else {
     $('.serv-arr-up').hide();
   }
 });





}); //ready



    
$(document).ready(function () {

    /// REMPLAZAR IMG WEBP POR ORIGINAL

    // function replaceWebpPng() {
    //     var ua = navigator.userAgent.toLowerCase();
    //     if (ua.indexOf('safari') != -1) {
            
    //         if (ua.indexOf('chrome') > -1) {
    //             // console.log("chrome") // Chrome
    //         } else {
    //             // console.log("safari") // Safari

    //             $("img").each(function () {
    //                 var oldSrc = $(this).attr("src").replace("webp", "png");
    //                 $(this).attr("src", oldSrc);
    //             });
    
                
    //             // $("img").each(function () {
    //             //     var oldSrc = $(this).attr("src").replace("webp", "png"),
    //             //         imgPng = $(this).attr("src").split(".").pop();
                    
    //             //     $(this).attr("src", oldSrc);
    //             //     console.log(imgPng);

    //             //     if (imgPng == "png") {
    //             //         if ($(this).onerror == null) {
    //             //             // var newSrc = $(this).attr("src").replace("png", "jpg");
    //             //             // $(this).attr("src", newSrc);
    //             //             $(this).css("border", "1px solid red")
                            
    //             //         }
    //             //     }
                    
    //             // });
    //         }
    //     }
    // }

    // replaceWebpPng();

    // REGISTER SLIDE
    
    
    /// HEADER

    
    function menuFixed() {
        
        $(".header--navegacion .btn").on("click", function () {
            $(".header").toggleClass("headerOn");
            $(this).toggleClass("nav-on");
            $(".modal-backdrop").toggleClass("d-none show");
        });
            
        var posSection = $(".header").offset().top - $(window).scrollTop() + 80;

        $(window).on("scroll", function () {
            var scrolleo = $(window).scrollTop();

            if (scrolleo < posSection) {
                $(".header").removeClass("navFixed");
                $("#navbarNav li").removeClass("activo");
            }
            
            else {
                $(".header").addClass("navFixed");
            }

        });

    }

    menuFixed();

    function anclas() {
        $("#navbarNav li").on("click", function () {
            var nameLi = $(this).attr("id").replace("li--", "home--");
    
            $("html, body").animate({ scrollTop: nameSection = $("." + nameLi).offset().top - 150 }, 1500);
            
            $("#navbarNav li").removeClass("activo");
            $(this).addClass("activo");

            $(".header").toggleClass("headerOn");
            $(".header--navegacion .btn").toggleClass("nav-on");
            $('.navbar-collapse').collapse('hide');
            
        });

        $("#header--logo").on("click", function () {
            window.parent.$("html,body").animate({scrollTop:"0"}, 1000);
            $("#navbarNav li").removeClass("activo");
        });

        var posSection = $("section");

        $(document).scroll(function () {
            posSection.each(function () {
                var posRow = $(this).offset().top - 200;
                var scrolleo = $(window).scrollTop();
                var nameLi = $(this).attr("class").replace("home--", "li--");

                if (scrolleo > posRow) {
                    $("#navbarNav li").removeClass("activo");
                    $("#"+nameLi).addClass("activo");
                }
        });
    });
        
    }

    anclas();

    /// EFECTOS

    function efectoFade() {
        
        function sectionFade() {
            var sectionFade = $(".sectionFade");
            sectionFade.each(function () {
                var posSection = $(this).offset().top - 700;
                var scrolleo = $(window).scrollTop();
 
                if (scrolleo > posSection) {
                    $(this).find($(".objetFade")).addClass("transition1");
                } else {
                    $(this).find($(".objetFade")).removeClass("transition1");
                }
 
            });
        }
         
     
         sectionFade();
         
 
        
 
        $(document).scroll(function() {
            sectionFade();
        });
     }
    
    efectoFade();


    function efectoParallax() {
        var suma = 0,
            objParallax = $(".objParallax"),
            iScrollPos = 0,
            posSection = objParallax.parents(".home--nosotros").offset().top,
            heightSection = objParallax.parents(".home--nosotros").height() + 100,
            limiteParallax = posSection - heightSection;

        $(window).on("scroll", function(){   

            var iCurScrollPos = $(this).scrollTop();

            if (iScrollPos > limiteParallax) {
                console.log("supera");
            } else {
                console.log("no supera");
                if (iCurScrollPos > iScrollPos) {
                    //Scrolling Down

                    if (iScrollPos > limiteParallax) {
                        suma = suma + 0;
                    } else {
                        suma = suma + .5;
                    }

                    objParallax.css("transform", "translateY(" + suma + "px)");
                    


                } else {

                    //Scrolling Up
                    if (iScrollPos > limiteParallax) {
                        suma = suma + 0;
                    } else {
                        suma = suma - .5;
                    }

                    objParallax.css("transform", "translateY(" + suma + "px)");
                    

                }

            }

            iScrollPos = iCurScrollPos;

        });

        
    }

    // efectoParallax();

    /// CARRUSEL HISTORIA

    function carruselProceso() {
        var owlCarousel = $('#carrusel-historia');

        if ($(window).width() < 996) {
            owlCarousel.owlCarousel({
                autoplay: false,
                dots: false,
                nav: true,
                items: 1,
                loop: false,
                margin:20
                
            });
            // console.log("m");
        }

        else {
            owlCarousel.trigger('destroy.owl.carousel', 0);   
            // console.log("d");
        }
    }

    carruselProceso();

    
    function sliderVertical() {

        var posSection = $(".home--proceso--title").offset().top - $(window).scrollTop();
        var altoSeccion = $(".home--proceso").height();
        var limite = altoSeccion + posSection;
        

        $(window).on("scroll", function(){       
            var scrolleo = $(window).scrollTop();    

            if( scrolleo > posSection){
                // console.log("entr");
                // $("body").css("overflow-y", "hidden");
            }
            
            else {
                // $("html, body").animate({ scrollTop: $(".home--proceso").offset().top - 80 }, 1500);
                // console.log("NO entr");
                // $("body").css("overflow-y", "scroll");
            }

            // console.log(scrolleo, posSection);

        }); 


        if ($(window).width() > 996) {
            // var itemsProgreso = $(".home--proceso--carrusel .item h5").each(function () {
            //     console.log($(this).text());
            // });
            
            // $(".numeroItems").append(itemsProgreso);
            // console.log(itemsProgreso);

            // var menu = [itemsProgreso];
            var menu = ["1. Cultivo y cosecha: ","2. Selección de materia prima:","3. Corte de la piña:", "4. Traslado:", "5. Cocimiento:", "6. Molienda:", "7. Fermentación:", "8. Destilación:"]

            var swiper = new Swiper('.swiper-container', {
                direction: 'vertical',
                slidesPerView: 1,
                initialSlide:0,
                mousewheel: false,
                speed: 1000,
                threshold: 300,
                // touchReleaseOnEdges: true,
                effect: "fade",
                pagination: {
                    el: '.numeroItems',
                          clickable: false,
                        renderBullet: function (index, className) {
                            return '<h5 class="' + className + '">' + (menu[index]) + '</h5>';
                        },
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                // mousewheel: {
                //     releaseOnEdges: true,
                // },

                on: {
                    // reachBeginning: function() {
                    //     console.log("primero");

                    // },
                    init: function () {
                        idSwiper = $(".swiper-slide-active").attr("id").replace("swiper", "");
                        
                        $(".numeroItems h5").removeClass("titleOn");
                        $("#progreso" + idSwiper).addClass("titleOn");
    
                    },
                    slideChange: function () {
                        idSwiper = $(".swiper-slide-active").attr("id").replace("swiper", "");
                        $(".numeroItems h5").removeClass("titleOn");
                        $("#progreso" + idSwiper).addClass("titleOn");
                        
                    }
                }
                
            });
            
            
            
            
            
        // swiper.on('reachBeginning', function () {
        //     console.log("primero");
        // });
    
        // swiper.on('reachEnd', function () {
        //     console.log("ultimo");
        //     swiper.mousewheel.enable ();
        // });

       

            
        }

        
    }

    sliderVertical();

    $(window).on('resize', function () {
        carruselProceso();
        sliderVertical();
    });


    /////////// VALIDACION FORMULARIOS CONTACTO ///////////
    
    /// TEXTO

    function valText(nameInput) {

        var regEx = /^[a-zA-Z ]*$/;
        var validText = regEx.test(nameInput.val());

        if (nameInput.val().length < 1) {
            nameInput.siblings("span").remove();
            nameInput.after("<span class='error-input'>Campo requerido");
        }

        else {
            nameInput.siblings("span").remove();
            
            if (!validText) {
                nameInput.siblings("span").remove();
                nameInput.after('<span class="error-input"> Solo se aceptan letras </span>');
                nameInput.siblings("span").show();
            }
        
            else {
                nameInput.siblings("span").remove();
            }    
        }
        
    }

     /// TEXTO Y NUMERO

     function valTextNum(nameInput) {
    
        if (nameInput.val().length < 1) {
            nameInput.siblings("span").remove();
            nameInput.after("<span class='error-input'>Campo requerido");
        }

            else {
                nameInput.siblings("span").remove();
                var regEx = /^[A-Za-z0-9 _]*[A-Za-z0-9][A-Za-z0-9 _]*$/;
                var validText = regEx.test(nameInput.val());

                if (!validText) {
                    nameInput.siblings("span").remove();
                    nameInput.after('<span class="error-input"> No se permiten caracteres especiales </span>');
                    nameInput.siblings("span").show();
                }

                else {
                    nameInput.siblings("span").remove();
                }    
        }
     }
    
    /// EMAIL

    function valMail(nameInput) {
        if (nameInput.val().length < 1) {
            nameInput.siblings("span").remove();
            nameInput.after("<span class='error-input'>Campo requerido");
         }
            
        else{
            var regEx = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            var validNumbre = regEx.test(nameInput.val());
    
            if (!validNumbre) {
                nameInput.siblings("span").remove();
                nameInput.after('<span class="error-input"> Verifica el formato de email </span>');
                nameInput.siblings("span").show();
            }
    
            else{
                nameInput.siblings("span").remove();
            }
        }
    }

     $('#btn-mensaje').on("click", function() {

        valText($("#input-nombre"));
        valMail($("#input-correo"));
        valTextNum($("#input-comentarios"));
        

        // VALIDATE ALL

        if ($('.home--contacto .error-input').length == 0) {
            $('#modalContacto').modal('show');
        }

    });

    $('#modalEdad').modal('show');
    

});

    


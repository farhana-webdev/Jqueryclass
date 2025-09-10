$(function(){
    $("#hide").click(function(){
        $(".box").hide(1000)
    })
})

$(function(){
    $("#show").click(function(){
        $(".box").show(1000)
    })
})

$(function(){
    $("#showhide").click(function(){
        $(".box").toggle(1000)
    })
})

$(function(){
    $("#fadein").click(function(){
        $(".box").fadeIn();
    });
});

$(function(){
    $("#fadeout").click(function(){
        $(".box").fadeOut();
    });
});

$(function(){
    $("#fadeinout").click(function(){
        $(".box").fadeToggle();
    });
});


$(function(){
    $("#slideUp").click(function(){
        $(".box").slideUp();
    });
});
$(function(){
    $("#slideDown").click(function(){
        $(".box").slideDown();
    });
});





$(function(){
    $("#slideUpDown").click(function(){
        $(".box").slideToggle();
    });
});

$(function(){
    $("#come").click(function(){
        $(".box").addClass("comego");
    });
});
$(function(){
    $("#go").click(function(){
        $(".box").removeClass("comego");
    });
});




$(function(){
    $("#toggleClass").click(function(){
        $(".box").toggleClass("comego");
    });
});
function popup_message(message, color) {
    toastr.options = {
        "newestOnTop": false,
        "progressBar": false,
        "positionClass": "toast-top-center",
        "preventDuplicates": false,
        "onclick": null,
        "showDuration": "300",
        "hideDuration": "100",
        "timeOut": "1500"
    }

    document.head.appendChild(document.createElement("style"));
    var styleSheets = document.styleSheets;
    styleSheets[styleSheets.length-1].addRule('#toast-container>.toast', "background-color: "+color+";");
    
    toastr.info(message)
}


 function modalShow(){
    const modal = document.querySelector('#modal');
    const body = document.querySelector('body');

    body.classList.add('modal-show')
    modal.classList.add('show')
    modal.scrollTo({ top: 0 })

 }

 function policyShow(){
    const modal = document.querySelector('#policy-modal');
    const body = document.querySelector('body');

    body.classList.add('modal-show')
    modal.classList.add('show')
    modal.scrollTo({ top: 0 })

 }

function modal_close() {
    const body = document.querySelector('body');
    const modal_content = document.querySelector('.modal-box');

    $('#modal').addClass('disappeear')
    modal_content.classList.add('remove')

    setTimeout(() => {
        $('#modal').removeClass('disappeear')
        $('#modal').removeClass('show')
        modal_content.classList.remove('remove')
    }, 500);
    body.classList.remove('modal-show')
}


function alert_close() {
    const body = document.querySelector('body');
    const modal_content = document.querySelector('.modal-box');

    $('#modal').addClass('disappeear')
    modal_content.classList.add('remove')

    setTimeout(() => {
        $('#modal').removeClass('disappeear')
        $('#modal').removeClass('show')
        modal_content.classList.remove('remove')
    }, 500);
    body.classList.remove('modal-show')
}



$(document).on("click", ".modal.show", function (event) {
    if( event.target.className=='modal show'){
        const body = document.querySelector('body');
        const modal_content = document.querySelector('.modal-box');

        $(this).addClass('disappeear')
        modal_content.classList.add('remove')
    
        setTimeout(() => {
            $(this).removeClass('disappeear')
            $(this).removeClass('show')
            modal_content.classList.remove('remove')
        }, 500);
        body.classList.remove('modal-show')
    }
});

$(document).on("click", ".post", function (event) {
    $('#loading').addClass("show");
});

window.onpageshow = function (event) {
    if (event.persisted || (window.performance && window.performance.navigation.type == 2)) {
        $('#loading').removeClass("show");

    }
}
  
Array.from(document.getElementsByClassName('policy')).forEach(function(element) {
    element.addEventListener('click', function(){
       policy(element.id);
    });
});

   function policy(element) {
       
       let title ="이용약관"
       if(element=='privacy')
       title="개인정보처리방침"

       let subtitle ="2022년 4월 21일 시행"
       if(element=='privacy')
       subtitle="2022년 4월 21일 시행"

       $.ajax({
           url: '/policy',
           dataType: 'html',
           data: { type: element },
           type: 'put',
           success: function (result) {
               if (result) {
                   let policy_title = document.getElementById('policy-title')
                   let policy_subtitle = document.getElementById('policy-subtitle')
                   let policy = document.getElementById('policy-modal-context')
                   policy_title.innerHTML = '<i class="fa-solid fa-flag"></i>'+title
                   policy_subtitle.innerHTML = subtitle
                   policy.innerHTML = result;
                   policyShow();
               }
           }
       });
   }

   
$(function () {
    $('.eyes').on('click', function () {
        $('.input-data.password').toggleClass('active');

        if ($('.input-data.password').hasClass('active') == true) {
            $(this).find('.fa-eye').attr('class', "fas fa-eye-slash")
            $('#password').attr('type', "text");

        }
        else {
            $(this).find('.fa-eye-slash').attr('class', "fas fa-eye")
            $('#password').attr('type', 'password');
        }
    });
});


tippy('.copy-tippy', {
    content: '복사 완료',
    offset: [0, 0],
    trigger: 'click',
    theme: 'tippy',
    hideOnClick: true,
    animation: 'shift-away',
    arrow: true, onShow(instance) {
        setTimeout(function () { instance.hide() }, 1000);
    }
})

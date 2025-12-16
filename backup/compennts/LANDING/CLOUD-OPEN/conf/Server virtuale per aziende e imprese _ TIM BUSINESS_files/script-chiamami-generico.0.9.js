var floatingCollapser = function () {
    var $floating = document.querySelector('.to-floating-green-number') || 0,
        _delay = 4000;
    if ($floating) {
        setTimeout(function () {
            $floating.classList.add('-expanded');
        }, _delay);
        setTimeout(function () {
            $floating.classList.remove('-expanded');
        }, _delay * 2);
    }
}

function bloccacaratteri(e) {
    if (e.which < 48 || e.which > 57) {
        e.preventDefault();
    }

    valore = this.value;
    if (valore.length >= 8) {
        //console.log('disabilito');
        $('#chiamami-subito-button').removeAttr('disabled');
    }
}

function CheckCellulare(numero) {
    if (numero.match(new RegExp("^3[0-9]{7,10}$", "i"))) return 1
    else return 0
}
function CheckFisso(numero) {
    if (numero.match(new RegExp("^0[0-9]{8,11}$", "i"))) return 1
    else return 0
}

function chiamaIsn(numero, esito) {
    var pagina = window.location.href;

    $.ajax('https://www.is-network.it/lead_salva_webcallback.php', {
        method: 'POST',
        dataType: 'jsonp',
        data: { numero_telefono: numero, response: esito, url_pagina: pagina }
    });
}

$(function () {

    var $form = $('#callform')
    var $button = $('#chiamami-subito-button')
    var $phone = $('#numero-telefono')
    var $error = $form.find('.error')
    var $success = $form.find('.success')

    $('#mod-chiama').on('click', function () {
        $button.show()
        $error.addClass('-hidden')
        $success.addClass('-hidden')
    });


    function onError(error) {
        $error
            .text(error || "Si è verificato un errore durante la richiesta. Riprova")
            .removeClass('-hidden')

        chiamaIsn($phone.val(), error || 'KO');
    }

    function onSuccess() {
        $success.removeClass('-hidden');
        $success.css('font-size', '2.5rem');
        $button.hide();

        var numero_tel = $phone.val();
        var numero_criptato = md5(numero_tel); //codice per cript

        chiamaIsn(numero_tel, 'OK');

        $phone.val('');
        $phone.hide();
        $phone.parent().next().hide();
        $phone.next().hide();

        window._adftrack = Array.isArray(window._adftrack) ? window._adftrack : (window._adftrack ? [window._adftrack] : []);
        window._adftrack.push({ HttpHost: 'track.adform.net', pm: 554155, divider: encodeURIComponent('|'), pagename: encodeURIComponent(pagename_esito), order: { itms: [{ sv80: numero_criptato }] } });
        (function () { var s = document.createElement('script'); s.type = 'text/javascript'; s.async = true; s.src = 'https://s2.adform.net/banners/scripts/st/trackpoint-async.js'; var x = document.getElementsByTagName('script')[0]; x.parentNode.insertBefore(s, x); })();

        _satellite.track('popupThankYouPage', { modalName: "clientRecall", });
    }

    $button.on('click', function () {

        if (CheckCellulare($phone.val()) == 0 && CheckFisso($phone.val()) == 0) {
            onError('Il numero inserito non è corretto')
        }
        else {
            $.ajax(url, {
                method: 'POST',
                data: {
                    telefono: $phone.val(),
                    nome: '',
                    campaignId: campagna,
                    secret: codiceSecret,
                },
                beforeSend: function () {
                    $button.attr('disabled', 'disabled')
                    $error.addClass('-hidden')
                },
                error: function (data) {
                    onError()
                },
                success: function (data) {
                    //console.log(data.error)
                    if (data.error != null) {
                        onError(data.error)
                    } else {
                        onSuccess()
                    }
                },
                complete: function () {
                    $button.removeAttr('disabled')
                },
            })
        }
        return false;
    })
});

$(document).ready(function () {

    window.addEventListener('load', floatingCollapser);

    $('#numero-telefono').keypress(bloccacaratteri);


});
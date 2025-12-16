<script>
    var att_config = {
        //Nome del Cookie, non inserire caratteri speciali, spazi e lettere maiuscole
        cookieName: "popup_samsung_galaxy_zFold7",
        //durata del cookie
        cookieExpires: 20,
        // Ritardo in secondi di comparsa della modale
        delay: 5,
        //Impostare su true per permettere la chiusura della modale cliccando al di fuori di essa
        clickBackgroundToClose: false,
        //Imposta se mostrare la CTA primaria
        primaryCTA: true,
        //Imposta se mostrare l'immagine in fondo
        imageBottom: false,
        // url per l'immagine del bottone di chiusura
        declineText: "https://cdnbu.tim.ticdn.it/content/dam/flybu/target_modal/popup-prodotti/close.svg",
        // url dell'immagine in alto
        imageUrl: "/content/dam/flybu/lancio-samsung/foldable-7/APP_4474X1697.webp",
        // Titolo
        title: "Galaxy Z Fold7",
        //Prezzo barrato
        priceStrike: "62,83€",
        //Prezzo
        price: "54",
        //Decimali del prezzo
        priceDecimal: "€",
        //Testo al di sotto del prezzo
        priceSubtitle: "/MESE",
        // descrizione, ogni valore crea un paragrafo. È possibile inserire codice HTML. Si consiglia di inserire codice solo per la formattazione(es. tag strong, <br/> etc.)
        description: [""],
        //sottotitolo
        subtitle: "Solo online",
        // Testo della cta
        buttonText: "VAI ALLA PROMO",
        // Testo della cta2
        buttonText2: "CHIAMA",
        //Link della cta
        buttonLink: "https://timbusiness.tim.it/prodotti/smartphone/samsung/samsung-galaxy-z-fold7",
        //Link della cta2
        buttonLink2: "tel:800583911",
        //Target della cta (_blank, _self, _parent)
        button1Target: "_self",
        // url dell'immagine presente in fondo
        imageBottomUrl: "",
    };

    window.getCookieCampaign = (name) => {
        return document.cookie
            .split(";")
            .map((i) => i.trim())
            .map((i) => ({
                name: i.split("=")[0],
                value: i.split("=")[1],
            }))
            .find((item) => item.name.match(new RegExp(name)));
    };

    const makeCookie = () => {
        const daysToTimestamp = (days) => days * 24 * 60 * 60 * 1000;
        /*const get = name => {
              return window.getCookieCampaign(name);
          }*/
        const set = (name, value, expireDays = 10, path = "/") => {
            const expireDate = new Date();
            expireDate.setTime(expireDate.getTime() + daysToTimestamp(expireDays));
            document.cookie = name + "=" + value + ";expires=" + expireDate.toUTCString() + ";path=" + path;
            console.log(name + "=" + value + ";expires=" + expireDate.toUTCString() + ";path=" + path);
        };
        const check = (name) => {
            const cookie = window.getCookieCampaign(name);
            if (cookie) {
                // console.log(`Cookie ${name} found: ${cookie}`);
                return !!cookie;
            }
            // console.log(`Cookie ${name} not found`);
            return false;
        };
        const remove = (name) => {
            document.cookie = name + `=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        };
        return {
            //get,
            set,
            check,
            remove,
        };
    };

    (function () {
        "use strict";
        const cookieManager = makeCookie();
        if (!cookieManager.check(att_config.cookieName)) {
            cookieManager.set(att_config.cookieName, 1, att_config.cookieExpires);
            var title = null != att_config.title && att_config.title ? att_config.title : "",
                description = null != att_config.description && att_config.description ? att_config.description : [],
                imageUrl = null != att_config.imageUrl && att_config.imageUrl ? att_config.imageUrl : "",
                imageBottomUrl = null != att_config.imageBottomUrl && att_config.imageBottomUrl ? att_config.imageBottomUrl : "",
                subtitle = null != att_config.subtitle && att_config.subtitle ? att_config.subtitle : "",
                priceStrike = null != att_config.priceStrike && att_config.priceStrike ? att_config.priceStrike : "",
                price = null != att_config.price && att_config.price ? att_config.price : "",
                priceDecimal = null != att_config.priceDecimal && att_config.priceDecimal ? att_config.priceDecimal : "",
                priceSubtitle = null != att_config.priceSubtitle && att_config.priceSubtitle ? att_config.priceSubtitle : "",
                buttonText = null != att_config.buttonText && att_config.buttonText ? att_config.buttonText : "",
                buttonText2 = null != att_config.buttonText2 && att_config.buttonText2 ? att_config.buttonText2 : "",
                button1Target = null != att_config.button1Target && att_config.button1Target ? att_config.button1Target : "",
                buttonLink = null != att_config.buttonLink && att_config.buttonLink ? att_config.buttonLink : "",
                buttonLink2 = null != att_config.buttonLink2 && att_config.buttonLink2 ? att_config.buttonLink2 : "",
                declineText = null != att_config.declineText && att_config.declineText ? att_config.declineText : "",
                primaryCTA = null != att_config.primaryCTA && att_config.primaryCTA ? att_config.primaryCTA : "",
                imageBottom = null != att_config.imageBottom && att_config.imageBottom ? att_config.imageBottom : "",
                lastpath = document.location.pathname,
                //nomepagina:cookie:cta_label
                omniturecta1 = `timbusiness.it:` + lastpath.substring(lastpath.lastIndexOf("/") + 1) + `:popup:` + att_config.cookieName + `_` + att_config.buttonText,
                omniturecta2 = `timbusiness.it:` + lastpath.substring(lastpath.lastIndexOf("/") + 1) + `:popup:` + att_config.cookieName + `_` + att_config.buttonText2,
                omniturecta3 = `timbusiness.it:` + lastpath.substring(lastpath.lastIndexOf("/") + 1) + `:popup:` + att_config.cookieName + `_` + `CLOSE`,
                template =
                    '\n<div id="att_lightbox">\n  <div class="att_lightbox_background"></div>\n  <div class="att_popup">\n <div class="att_popup_wrapper">\n   <div class="att_lightbox_left">\n <div class="img-description"><img alt="Samsung Galaxy Z Fold7" src="' +
                    imageUrl +
                    '"/></div>\n<h1 class="att_lightbox_header">' +
                    title +
                    //'</h1>\n  <p class="ta-paragraph text-center">Acquista ora i modelli da 512GB al prezzo dei 256GB. <span style="text-decoration: underline;"> Fino al 24 luglio. </span></p>' +
                    '<div class="ta-price ta-price--nota-bottom "><div class="ta-price__top">A partire da <span class="ta-price__top--strike">62,83€</span></div><div class="ta-price__center"><strong>54</strong><div class="ta-price__cents"><div><span>,00€</span></div>/mese</div></div></div>' +
                    // priceStrike +
                    // '</strike></strong></div>&nbsp;<div class="ta-price__center"><strong>' +
                    // price +
                    // "</strong><div><span><strong></strong>" +
                    // priceDecimal +
                    // "</strong></span>" +
                    // priceSubtitle +
                    // "</div></div></div> " +
                    // description.map((element) => `<p>` + element + `</p>`).join("") +
                    '\n  <div class="modal-cta-container"><a omniturecta="' +
                    omniturecta1 +
                    '" class="ta-button -primary' +
                    (primaryCTA ? "" : "hidden") +
                    '" rel="external" href="' +
                    buttonLink +
                    '"  target="' +
                    button1Target +
                    '"><span class="ta-button__txt">' +
                    buttonText +
                    '</span></a>\n </div>\n <div class="modal-cta-container mobile"><a omniturecta="' +
                    omniturecta2 +
                    '" class="ta-button -special-white-negative ' +
                    (primaryCTA ? "" : "hidden") +
                    '" rel="external" href="' +
                    buttonLink2 +
                    '"  target="' +
                    button1Target +
                    '"><span class="ta-button__txt">' +
                    buttonText2 +
                    "</span></a>\n </div>\n <p>" +
                    // subtitle +
                    '</p>\n <div class="img-description ' +
                    (imageBottom ? "" : "hidden") +
                    '"><img alt="img description" src="' +
                    imageBottomUrl +
                    '"/></div>\n</div>\n    </div>\n <a id="att_lightbox_close" href="#" omniturecta="' +
                    omniturecta3 +
                    '">\n <img src="' +
                    declineText +
                    '" />\n </a>\n </div>\n </div>\n',
                style =
                    "\n.hidden {\ndisplay:none!important;\n}\n.desktop {\n display:block;\n}\n.mobile{\n display:none;\n}\n #att_lightbox .att_lightbox_header,#att_lightbox .ta-price,#att_lightbox p,#att_lightbox .modal-cta-container {\n padding:4px 15px}\n #att_lightbox  {\n  display: none;\n  justify-content: center;\n  align-items: center;\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 100000000;\n  width: 100%;\n  height: 100vh;\n  margin: 0;\n  padding: 0;\n}\n.att_lightbox_background {\n  display: block;\n  position: fixed;\n  width: 100%;\n  height: 100vh;\n  top: 0;\n  left: 0;\n  background-color: black;\n  opacity: 0.75;\n  z-index: 1000;\n  margin: 0;\n  padding: 0;\n}\n.att_popup {\n background-color:#001136;\n  max-width: 500px;\n  width: 98%;\n  margin: 0;\n    z-index: 1001;\n position:relative;\n padding:0;\n}\n .att_popup_wrapper {\n width:100%;\n max-height:100vh;\n overflow-y:auto;\n display: grid;\n grid-template-columns:1fr;\n } .att_lightbox_left {\n display:flex;\n flex-direction:column;\n  padding:0;\n  height: 100%;\n color: #081677;\n}\n  .att_lightbox_left .img-description {\n display:flex;\n justify-self:flex-end;\n margin:auto 0 0 0;}\n .att_lightbox_left .img-description img {\n width:100%\n}\n .att_lightbox_left p {\n margin:6px 0 15px 0;\n text-align:center;\n}\n \n.att_lightbox_header {\n  font-size: 24px;\n text-align:center;\n   margin: 11px 0 11px 0;\n  line-height: 34px;\n}\n .att_lightbox_left .ta-price {\n display:flex; gap: 1rem; align-items:center;\n justify-content:center;\n margin-bottom:0;\n}\n  .att_lightbox_left .ta-price-left strike {\n font-size:2rem;\n margin-bottom:2px;\n}\n .modal-cta-container{\n text-align:center;\n}\n .modal-cta-container .-special-white {\n min-width:250px;\n background:white;\n color: #001136;\n width:auto;}\n .modal-cta-container .-special-white-negative{\n min-width:250px;\n background:#001136;\n color: #ffffff;\n border:solid 2px #ffffff;\n width:auto;}\n .modal-cta-container .-special-white .ta-button__txt {\n font-size:24px; font-weight:400;\n}\n .modal-cta-container .-special-white-negative .ta-button__txt {\n font-size:24px; font-weight:400;\n}\n .att_lightbox_subhheader {\n  font-size: 21px;\n  text-align: left;\n font-weight:200;\n   line-height: 1.35;\n margin-bottom:15px\n}\n#att_lightbox_close {\n text-decoration: none;\n position:absolute;\n right:10px;\n top:10px;\n width:35px;\n}\n #att_lightbox_close img {\n width:100%; filter: invert(1);\n}\n #att_lightbox_close:hover {\n  text-decoration: underline;\n}\n @media (max-width: 767px) {.desktop {\n display:none!important;\n}\n.mobile{\n display:block;\n}\n.att_popup {\n width:100%;\n height:100%;\n padding:0;\n} #att_lightbox{\n height:auto;\n align-items:flex-start;\n}.att_popup_wrapper{\n max-height:100%;\n grid-template-columns:1fr;\n}\n .att_lightbox_left {\n order:2;\n padding:0;\n}\n @media (max-width: 991px) {\n .att_lightbox_left .img-description {margin:0;\n}\n}\n",
                handlers = function () {
                    var t = null != att_config.delay && att_config.delay ? att_config.delay : 5;

                    function n() {
                        document.getElementById("att_lightbox").style.display = "none";
                    }
                    !1 !== att_config.delay &&
                        setTimeout(function () {
                            att_config.fired || ((document.getElementById("att_lightbox").style.display = "flex"), (att_config.fired = !0));
                        }, 1e3 * t),
                        document.getElementById("att_lightbox_close").addEventListener("click", function (t) {
                            t.preventDefault(), n();
                        }),
                        document.querySelector(".att_lightbox_background").addEventListener("click", function (t) {
                            att_config.clickBackgroundToClose && (t.preventDefault(), n());
                        });
                };
            injector({
                template: template,
                style: style,
                handlers: handlers,
            });
            ("use strict");

            function injector(e) {
                console.log('■■■■■■■■■■■■■■■■■■■ ADOBE TARGET ACTIVITY START ■■■■■■■■■■■■■■■■■■■');
                var t = document.body,
                    l = document.createElement("div");
                e.templateClass && l.classList.add(e.templateClass), (l.innerHTML = null != e.template && e.template ? e.template.replace(/(\r\n\t|\n|\r\t)/gm, "") : ""), t.appendChild(l);
                var n = document.createElement("style");
                (n.innerText = null != e.style && e.style ? e.style.replace(/(\r\n\t|\n|\r\t)/gm, "") : ""), document.head.appendChild(n), null != e.handlers && "function" == typeof e.handlers && e.handlers();
            }
        }
    })();
</script>

<style>
    #att_lightbox .modal-cta-container {
        padding: 4px 15px;
    }

    #att_lightbox .att_popup {
        background-color: #F6F6FD;
        color: #081677;
        border: 1px solid #D0D4F3;
        border-radius: 2rem;
    }

    .att_lightbox_left .ta-price {
        flex-direction: column;
    }

    #att_lightbox .ta-price__top {
        display: flex;
        flex-direction: row;
        gap: 0.5rem;
        align-items: center;
        text-transform: initial;
    }

    #att_lightbox .att_lightbox_header {
        margin: 20px 0 0 !important;
    }

    .text-center {
        text-align: center;
        margin-bottom: 8px;
        padding: 0 8%;
    }

    .att_lightbox_left .img-description img {
        width: 80% !important;
        margin-left: 10%;
    }

    .price-top {
        text-align: center;
        margin-top: 20px;
    }

    .att_lightbox_header,
    .text-center {
        padding: 5px 10% !important;
    }

    @media (max-width: 47.99em) {
        .att_lightbox_background {
            top: auto;
        }

        #att_lightbox {
            top: 50%;
            transform: translate(0, -50%);
            align-items: center;
        }
    }
</style>
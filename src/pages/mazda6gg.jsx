import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


function mazda6gg() {
  useEffect(() => {
    AOS.init({ duration: 800 });

    const buttonUp = document.getElementById("button-up");
    const scrollHandler = () => {
      if (window.scrollY > 300) {
        buttonUp.style.display = "block";
      } else {
        buttonUp.style.display = "none";
      }
    };

    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <main className="main">
      <section className="promogg">
        <div className="container">
          <div className="promo-inner">
            <h1 className="title">MAZDA</h1>
            <h2 className="subtitle">FEEL ALIVE</h2>
            <p className="promo-text">Made in Japan</p>
            <a
              href="#!"
              className="promo-arrow"
              id="scroll_bottom"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
              }}
            >
              <img src="/images/Group%208.svg" alt="arrow down" />
            </a>
          </div>
        </div>
      </section>

      <section className="info">
        <div className="container-info">
          {/* --- Historia --- */}
          <div className="info-part-f">
            <h3 className="info-title">Historia Mazdy 6 GG</h3>
            <div className="info-textbox">
              <p className="info-text">
                Pierwsza generacja Mazdy 6 pojawiła się na rynku w 2002 roku i była produkowana do 2007. Lifting modelu przeprowadzono zaś w 2005, o czym piszemy z prostego powodu – auta po nim nieco lepiej zabezpieczono przed korozją, ale to nie oznacza niestety, że wystarczająco. Model zastąpił na rynku znaną i lubianą Mazdę 626. „Szóstka” ma trzy nadwozia: sedana, liftbacka i kombi. W latach, gdy była produkowana, był to dość popularny zestaw nadwoziowy w klasie średniej. Wszystkie wersje mają taki sam rozstaw osi i różnią się przede wszystkim bagażnikiem. Sedan dysponuje kufrem o pojemności 500 l, liftback ma ich 492-1662, a kombi 505-1712 l. Pod maską Mazdy znajdziecie zarówno benzyniaki, jak i problematycznego diesla. Podstawową jednostką benzynową jest udany, ale nieco za słaby do tego auta, silnik 1.8 o mocy 120 KM. Dużo lepiej do charakteru auta pasuje jednostka 2.0 (moc: 141 lub 147 KM). Wersje z USA mogą mieć któryś z silników V6: 2.3/162 lub 166 KM albo 3.0 o mocy 222 KM. Mazda 6 to także sportowa odmiana MPS (z napędem 4×4), której silnik 2.3 Turbo, osiąga 260 KM. Diesel 2.0 CD (wtrysk bezpośredni) występuje w wersji 121-, 136- oraz 143-konnej. Przednie zawieszenie Mazdy oparte jest na kolumnach resorujących, z tyłu zaś zastosowano oś wielowahaczową, dzięki czemu samochód świetnie się prowadzi. Jako dość sportowe (oczywiście jak na rodzinne auto segmentu D), określić należy także wnętrze.
              </p>
            </div>
            <img className="histori-img" src="/images/mazda6gg_history.jpeg" alt="history" />
          </div>

          {/* --- Gallery --- */}
          <div className="info-part-s">
            <div className="mazda6-textbox">
              <h2 className="mazdasix">Mazda 6 GG</h2>
              <p>Różne wersje koloru nadwozia</p>
            </div>
            <div className="gallery-image">
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/czgg.jpg" alt="czarna" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Czarna</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/blgg.jpg" alt="Biala" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Biała</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/czegg.jpg" alt="czerwona" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Czerwona</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/bluegg.jfif" alt="niebieska" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Niebieska</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/szargg.jpg" alt="szara" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Szara</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/zelgg.jpg" alt="zolta" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Żólta</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/ciemgg.jpg" alt="ciemnoniebieska" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Ciemno-niebieska</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/baklazan.jpg" alt="baklazan" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Baklażan</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/zlota.jpg" alt="zlota" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GG</p>
                    <p className="opacity-low">Złota</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- Video --- */}
          <div className="info-part-t">
            <div className="video-text">
              <h3 className="stolecie-title">20-LETNIA GG</h3>
              <p>
                Mazda 6 GG/GY szybko zasłynęła z niezawodności. Jednak po kilku latach wyszło szydło z worka. Skonstruowane samodzielnie diesle 2.0 MZR-CD okazały się fatalne i wadliwe. Jednym z najpoważniejszych problemów był układ smarowania, który spowodował liczne przypadki zacierania się silnika. Co gorsza, po liftingu zmodyfikowany motor dostał filtr DPF, a to kolejny słaby punkt. Elektronika też nie daje spokoju.Plusem auta jest przyjemne wnętrze, duża funkcjonalność, ładny wygląd i rewelacyjne właściwości jezdne. Jednak eksploatacyjne jest to po prostu nieudany model, jaki trudno polecić za pieniądze, które można wydać lepiej, na inny samochód.
              </p>
            </div>
            <div className="video-container">
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/nLxi7q00Bg0"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default mazda6gg;
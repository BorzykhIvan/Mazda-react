import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


function mazda6gh() {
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
      <section className="promogh">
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
          <div className="info-part-f">
            <h3 className="info-title">Historia Mazdy 6 GH</h3>
            <div className="info-textbox">
              <p className="info-text">Mazda6 II (GH) – zadebiutowała podczas salonu samochodowego we Frankfurcie we wrześniu 2007 roku. Mazda 6 generacji GH była dostępna w 3 typach nadwozia: 4-drzwiowy sedan, 5-drzwiowy hatchback oraz kombi. Powyższe wersje nadwozia można było dodatkowo zakupić w wersji "Dynamic Sport" która charakteryzowała się zmianami stylistycznymi oraz bardziej rozbudowanym wyposażeniem wewnętrznym.W 2010 roku auto przeszło facelifting. Główną zmianą wizualną wprowadzoną w aucie jest nowy przedni zderzak, nowe reflektory oraz tylne światła. We wnętrzu na konsoli środkowej pojawiło się nowe wykończenie, oraz większy wyświetlacz licznika przebiegu i lampka "eco". Wprowadzono też bardziej komfortowe nastawy zawieszenia i szybciej nagrzewający się katalizator. Auto zadebiutowało podczas Salonu w Genewie w 2010.</p>
            </div>
            <img className="histori-img" src="images/ghhistory.jpg" alt="history"/>
          </div>
          <div className="info-part-s">
            <div className="mazda6-textbox">
              <h2 className="mazdasix">Mazda 6 GH</h2>
              <p>Różne wersje koloru nadwozia</p>
            </div>
            <div className="gallery-image">
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/ghczar.jfif" alt="czarna" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Czarna</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/ghbial.jpg" alt="Biala" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Biała</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/ghczerwona.jpg" alt="czerwona" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Czerwona</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/ghniebiesk.jpg" alt="niebieska" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Niebieska</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/ghszara.jpg" alt="szara" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Jasny-fiolet</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/ghkory.jpg" alt="baklazan" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GH</p>
                    <p className="opacity-low">Brązowa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="info-part-t">
            <div className="video-text">
              <h3 className="stolecie-title">14-LETNIA GG</h3>
              <p>Mazda 6 to średniej wielkości sedan z Japonii, który konkurował w bardzo zatłoczonym segmencie: z Fordem Mondeo, Volkswagenem Passatem, Toyotą Avensis, Citroenem C5, Peugeotem 508, Hondą Accord, Oplem Insignią, Renault Laguną, czy Skodą Superb. Mimo wszystko, samochód wyróżniał się na tle konkurencji sportową stylistyką i prowadzeniem.Wnętrze przypomina typowo japońskie konstrukcje z tamtego okresu. Mamy dobre materiały we wnętrzu, można było też zamówić skórzaną tapicerkę, a obok dość klasycznego już czerwonego podświetlenia zegarów i ekranu segmentowego na szczycie konsoli, w najbogatszych wersjach wyposażenia pojawiały się systemy multimedialne z nawigacją. Wnętrze jest naprawdę przestronne.</p>
            </div>
            <div className="video-container">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/NaMSdhYBSWU" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default mazda6gh;
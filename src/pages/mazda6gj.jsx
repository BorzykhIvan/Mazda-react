import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


function mazda6gj() {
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
      <section className="promogj">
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
            <h3 className="info-title">Historia Mazdy 6 GJ</h3>
            <div className="info-textbox">
              <p className="info-text">Mazda6 III (GJ) – po raz pierwszy zadebiutowała podczas salonu motoryzacyjnego w Moskwie we wrześniu 2012 roku. Tył Mazdy 6 III w wersji kombi Tył Mazdy 6 III w wersji sedan Mazda 6 III po I liftingu Mazda 6 III po drugim liftingu Wnętrze Mazdy 6 III po I liftingu Wnętrze Mazdy 6 III po II liftingu Pojazd poprzedził koncept o nazwie Takeri zaprezentowany w 2011 roku w Tokio. Samochód wprowadził pakiet rozwiązań określonych przez producenta jako SkyActiv, obejmujących m.in. lżejsze nadwozie niż konkurencja tej wielkości, oraz nowoczesne wolnossące i dość ekonomiczne silniki benzynowe, w sytuacji stosowania przez większość producentów mniejszych jednostek turbodoładowanych. Wersja kombi została zaprezentowana w Paryżu. Nietypowe jest, że odmiana kombi jest nieco krótsza od sedana i ma o 8 cm mniejszy rozstaw osi, co wynika z tego, że sedan spełnia wymagania wielkościowe rynku amerykańskiego. Stylistyka nowej odsłony serii 6, całkiem inna od poprzedników, spotkała się z powszechnym uznaniem – oceniana była jako jeden z najładniejszych samochodów klasy średniej, także jeszcze kilka lat po premierze. Zwłaszcza po kolejnych liftingach i ulepszeniu wykończenia wnętrza, Mazda aspirowała tym modelem do klasy samochodów premium.</p>
            </div>
            <img className="histori-img" src="images/gjhistory.jpg" alt="history"/>
          </div>
          <div className="info-part-s">
            <div className="mazda6-textbox">
              <h2 className="mazdasix">Mazda 6 GJ</h2>
              <p>Różne wersje koloru nadwozia</p>
            </div>
            <div className="gallery-image">
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/gjczarna.jpg" alt="czarna" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Czarna</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/gjbiala.jpg" alt="Biala" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Biała</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/gjczerwona.jfif" alt="czerwona" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Czerwona</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                <img src="images/gjniebieska.jpg" alt="niebieska" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Niebieska</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                <img src="images/ghszara.jpg" alt="szara" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Jasny-fiolet</p>
                  </div>
                </div>
              </div>
              <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                <img src="images/ghkory.jpg" alt="baklazan" />
                <div className="transparent-box">
                  <div className="caption">
                    <p>GJ</p>
                    <p className="opacity-low">Brązowa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="info-part-t">
            <div className="video-text">
              <h3 className="stolecie-title">GJ</h3>
              <p>RADOŚĆ I ELEGANCJA W JEDNYM. Mazda 6 łączy w sobie kunszt japońskich mistrzów rzemiosła, wykorzystujących najlepsze materiały, z nowoczesną technologią. Wnosi dodatkowy stylowy akcent do podróży służbowych, definiując od nowa poczucie dojrzałej elegancji. Luksusowe, komfortowe wnętrze oraz ekscytujące wrażenia z jazdy sprawiają, że najdłuższe podróże stają się przejemnością dla każdego z pasażerów.Połączenie naszej filozofii stylistycznej Kodo oraz technologii Skyactiv zaowocowało stworzeniem pojazdu równie pięknego, jak funkcjonalnego, który jest idealnym towarzyszem żyjącej intensywnie rodziny. Jak wszystkie Mazdy, jest zaprojektowany z myślą o Twoich potrzebach. Dzięki szerokiej gamie oryginalnych akcesoriów możesz bardziej dostosować Mazdę 6 do swojego stylu życia.</p>
            </div>
            <div className="video-container">
              <iframe width="560" height="315" src="https://www.youtube.com/embed/o3tMZuJWSD0" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default mazda6gj;
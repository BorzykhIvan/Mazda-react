import React, { useEffect } from "react";
import Header from "../components/header";
import AOS from "aos";
import "aos/dist/aos.css";

function Main() {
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
        <>
            <Header />

            <main className="main">
                <section className="promo">
                    <div className="container-main">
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
                            <h3 className="info-title">Historia Mazdy</h3>
                            <div className="info-textbox">
                                <p className="info-text">
                                    Mazda to japońska marka samochodów, której początków możemy doszukać się w 1920 roku, ale na pierwszy samochód przyszło nam jeszcze poczekać. Nazwa producenta pochodzi od zdrobnienia nazwiska założyciela firmy - Jyujiro Matsudy.<br /><br />Jyujiro Matsuda wraz z grupą przedsiębiorców zakłada w 1920 roku firmę Toyo Cork Kogyo Co. Ltd, która początkowo produkowała obrabiarki, a następnie zainteresowała się produkcją samochodów. Pierwszy pojazdem był zbudowany w 1931 roku trójkołowy model bagażówki przeznaczony na potrzeby armii, który nazwany został Go. Prototypy samochodów powstały w latach 40. XX wieku, ale na ich produkcyjne wersje trzeba było poczekać jeszcze klika lat.
                                </p>
                            </div>
                            <img
                                className="histori-img"
                                src="/images/100-Years-of-Mazda-Celebrating-Great-History-FB.jpg"
                                alt="history"
                            />
                        </div>
                        <div className="info-part-s">
                            <div className="mazda6-textbox">
                                <h2 className="mazdasix">Mazda 6</h2>
                                <p>Różne wersje nadwozia</p>
                            </div>
                            <div className="gallery-image">
                                <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                                    <img alt="ggsedan" src="images/ggsedan.svg" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GG</p>
                                            <p className="opacity-low">Sedan</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                                    <img src="images/ghsedan.svg" alt="ghsedan" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GH</p>
                                            <p className="opacity-low">Sedan</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                                    <img src="images/gjsedan.svg" alt="gjsedan" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GJ</p>
                                            <p className="opacity-low">Sedan</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                                    <img src="images/gghatch.svg" alt="gghatch" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GG</p>
                                            <p className="opacity-low">Hatchback</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                                    <img src="images/ghhatch.svg" alt="ghhatch" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GH</p>
                                            <p className="opacity-low">Hatchback</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                                    <img src="images/gjhatch.svg" alt="gjhatch" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GJ</p>
                                            <p className="opacity-low">Hatchback</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="zoom-in-left" data-aos-delay="100">
                                    <img src="images/ggkombi.svg" alt="ggkombi" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GG</p>
                                            <p className="opacity-low">Kombi</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="fade-in" data-aos-delay="200">
                                    <img src="images/ghkombi.svg" alt="ghkombi" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GH</p>
                                            <p className="opacity-low">Kombi</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="img-box" data-aos="zoom-in-right" data-aos-delay="300">
                                    <img src="images/gjkombi.svg" alt="gjkombi" />
                                    <div className="transparent-box">
                                        <div className="caption">
                                            <p>GJ</p>
                                            <p className="opacity-low">Kombi</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="info-part-t">
                            <div className="video-text">
                                <h3 className="stolecie-title">100-LECIE MAZDY</h3>
                                <p>
                                    30 stycznia 2020 roku Mazda obchodziła swoje 100-lecie dzięki Wam.To była długa podróż, ale udało nam się osiągnąć ten kamień milowy przy wsparciu wielu osób.Z tym głębokim uznaniem w naszych sercach wkraczamy w następne 100 lat.<br /><br />Poruszająca historia Mazdy rozpoczęła się od działalności związanej z produkcją i dystrybucją wyrobów z korka oraz późniejszego wyzwania, jakim była odbudowa własnej pozycji i całej społeczności Hiroszimy po tragicznych wydarzeniach II wojny światowej. Stawanie naprzeciw niemożliwemu oraz pokonywanie wszelakich barier stało się naszym fundamentem w ścieżce rozwoju marki jak i naszych produktów. Poznaj najważniejsze wydarzenia w naszej historii oraz dowiedz się, jak nasza przeszłość definiuje i kształtuje unikalne podejście do projektowania samochodów oraz ich antropocentryczny charakter.
                                </p>
                            </div>
                            <div className="video-container">
                                <iframe
                                    src="https://www.youtube.com/embed/KNFkmlfqXt0"
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}

export default Main;

import PagesNav from "../Navbar/Navbar.jsx";
import "./About.css";
import eitynes1 from "../Img/eitynes2026-1.jpg";
import eitynes2 from "../Img/eitynes2026-2.jpg";
import eitynes3 from "../Img/eitynes2025-1.jpg";
import eitynes4 from "../Img/eitynes2025-2.jpg";
function About() {
  return (<>
  <PagesNav />
    <div className="page About">
      
      <h1>Apie mane:</h1>
      <p className="text">
        Mane labai domina sportas. Nors seniau man sportas tikrai nebuvo prie
        širdies, tai pakeitė mano treneris, kuris mane labai motyvuoja save
        spausti iki pat galo. Kartu su juo gan intensyviai ruošiuosi artėjančiai
        privalomajai tarnybai kariuomenėje, kurios labai laukiu, nes kaip
        savanoris, aš esu motyvuotas tarnauti Lietuvai.
      </p>
      <p className="text">
        Esu patriotas bei katalikas ir myliu savo šalį ir kai atsiranda proga
        nebijau dalyvauti įvairiose kultūrinėse veiklose, kaip šių metų Kovo 11
        eitynės. (po apačia galite matyte kelias nuotraukas iš ten).
      </p>
      <div className="imageGrid"><img src={eitynes1} className="image"/>
      <img src={eitynes2} className="image"/></div>
      
      <p className="text">Štai čia dar kelios iš praeitų metų:</p>
      <div className="imageGrid"><img src={eitynes3} className="image"/>
      <img src={eitynes4} className="image"/></div>
      
      <p className="text">
        Oficialios darbo patirties neturiu, bet esu dirbęs statybų sektoriuje,
        kaip pagalbinis darbuotojas (net ir Vilniaus oro uosto kuro bazėje). Ši
        patirtis man tikrai parodė darbo ir pinigų vertę bei kaip sunku yra juos
        užsidirbti.
      </p>
      <p className="text">
        Įgavus vidurinį išsilavinimą ir pabaigus tarnybą dar neesu apsisprendęs,
        kur keliausiu toliau. Svarstau įsidarbinti kariuomenėje, o po to
        studijuoti universitete supratęs, ko aš iš ties noriu siekti.
      </p>
      <p className="text">
        Moku lietuvių bei anglų kalbas ir galiu aiškiai jomis susikalbėti. Mane
        tiesiog veža matematika, man sekasi su skaičiais bei loginio mastymo
        reikalaujančiomis užduotimis.
      </p>
    </div></>
  );
}

export default About;

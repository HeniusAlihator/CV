import PagesNav from "../Navbar/Navbar.jsx";
import "./Home.css";

function Home() {
  return (
    <>
      <PagesNav />
      <div className="page HomeContainer">
        <h1>Mano CV</h1>
        <h2>Sveiki, aš esu Matas Kavaliauskas ir čia yra mano CV</h2>
        <h3>Trumpai apie mane:</h3>
        <p className="text">
          Esu jaunas Javascript programuotojas, atlikęs arti 2 metų praktikos
          Techin profesinėje mokykloje.
        </p>
        <p className="text">Šiuo metu mokinuosi 12 klasėje Vilniaus Antakalnio gimnazijoje.</p>
      </div>
    </>
  );
}

export default Home;

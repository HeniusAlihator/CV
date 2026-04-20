import PagesNav from "../Navbar/Navbar.jsx";
import "./Contacts.css";
function Contacts() {
  return (
    <>
      <PagesNav />
      <div className="page Contacts">
        <h1>Kontaktai:</h1>
        <div className="text">
          <p className="text">Elektroninis paštas - matas.kavaliaukas@gmail.com</p>
          <p className="text">Numeris - 064739018</p>
        </div>
      </div>
    </>
  );
}
export default Contacts;

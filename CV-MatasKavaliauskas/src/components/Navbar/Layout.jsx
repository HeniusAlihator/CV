import { Outlet } from "react-router-dom";
import PagesNav from "./Navigation.jsx";

export default function Layout() {
    return(
        <>
        <PagesNav/>
        <Outlet/>
</>
    )
}
import { Outlet } from "react-router"
import Nav from "../components/ComponentsHome/Nav/Nav"
import Footer from "../components/ComponentsHome/Footer/Footer"

export default function PublicLayout() {
    return (
        <>
            <Nav />
            <div id="conteudo-principal" tabIndex="-1">
                <Outlet />
            </div>
            <Footer />
        </>
    )
}

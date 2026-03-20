import { Outlet } from "react-router"
import { Navbar } from "../../components/Navbar"
import { Footer } from "../../components/Footer"

export const Layout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer>
                2026 © Desenvolvido por Rodrigo Sousa | Projeto fictício sem fins comerciais, para aula de BFF com GraphQL da Alura
            </Footer>
        </>
    )
}
import { Outlet } from 'react-router-dom';
import NavBar from '../Sections/NavBar/NavBar';
import Footer from '../Sections/Footer/Footer';

function Layout() {
    return (
        <>
            <NavBar />
            <Outlet />
            <Footer />
        </>
    )
}

export default Layout
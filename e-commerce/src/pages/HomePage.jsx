import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { NavBar } from '../components/NavBar';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';

const HomePage = () => {
    return (
        <>
            <NavBar/>
            <Hero/>
            <Footer/>

        </>
    )
}
export default HomePage
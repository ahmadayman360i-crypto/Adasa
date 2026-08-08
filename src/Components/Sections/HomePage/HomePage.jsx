import HeroSection from './HeroSection/HeroSection'
import SelectedArticles from './SelectedArticles/SelectedArticles'
import Explore from './Explore/Explore'
import RecentArticles from './RecentArticles/RecentArticles'
import Contact from './ContactUS/Contact'
function HomePage(){
    return(
        <>
        {/* <h2>Home Page</h2> */}

        
        <HeroSection/>
        <SelectedArticles/>
        <Explore/>
        <RecentArticles/>
        <Contact/>
        </>
    )
}
export default HomePage
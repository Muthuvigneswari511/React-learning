import {Routes, Route,Link, NavLink} from 'react-router-dom';
import Home from './Home';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import './Nav.css';
import NotFound from './NotFound';
const Nav=()=>{
    return(
        <>
        <nav>
            <ol>
                <li><Link to='/'>Home</Link></li>
                <li><NavLink to='/about' className={({isActive})=>isActive?"active":""}>About</NavLink></li>
                <li><Link to='/projects'>Projects</Link></li>
                <li><Link to='/skills'>Skills</Link></li>
                
            </ol>
        </nav>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/projects' element={<Projects/>}/>
            <Route path='/skills' element={<Skills/>}/>
            <Route path='*' element={<NotFound/>}/>
        </Routes>
        </>
    );
}

export default Nav;
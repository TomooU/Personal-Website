import { Link } from "react-router"

export function Navbar() {

    return(
    <>
    <Link to="/">
        <button>Home</button>
    </Link>

    <Link to="/projects">
        <button>Projects</button>
    </Link>
    
    <Link to="/Tasks">
    <button>Tasks</button>
    </Link>
    </>    
    );
}

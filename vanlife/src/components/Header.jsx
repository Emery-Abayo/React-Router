import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="flex items-center justify-between px-7 h-28">
            <Link to="/" className="text-2xl font-extrabold text-black">#VANLIFE</Link>
            <nav className="flex gap-7 font-medium text-[#4d4d4d]">
                <Link to="/about">About</Link>
                <Link to="/vans">Vans</Link>
            </nav>
        </header>
    );
}
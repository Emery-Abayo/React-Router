import { Link } from "react-router-dom";
import heroImage from "../assets/home-hero.jpg";

export default function Home() {
    return (
        <section
            className="flex flex-1 flex-col justify-center bg-cover bg-center px-7 py-16 text-white"
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.46), rgba(0,0,0,0.46)), url(${heroImage})`,
            }}
        >
            <h1 className="text-4xl font-extrabold leading-[42px]">
                You got the travel plans, we got the travel vans.
            </h1>
            <p className="mt-6 leading-6">
                Add adventure to your life by joining the #vanlife movement.
                Rent the perfect van to make your perfect road trip.
            </p>
            <Link to="/vans" className="mt-12 rounded-[5px] bg-[#FF8C38] py-3 text-center font-bold">
                Find your van
            </Link>
        </section>
    );
}
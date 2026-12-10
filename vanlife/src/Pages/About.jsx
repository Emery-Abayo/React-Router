import { Link } from "react-router-dom";
import heroImage from "../assets/about-hero.jpg";

export default function About() {
    return (
        <>
            <img src={heroImage} alt="Person sitting on top of a camper van at night" className="h-[233px] w-full object-cover md:h-[450px]" />

            <div className="px-7 py-14">
                <h1 className="text-[32px] font-bold leading-[38px]">
                    Don’t squeeze in a sedan when you could relax in a van.
                </h1>
                <p className="mt-8 leading-[22px]">
                    Our mission is to enliven your road trip with the perfect travel van
                    rental. Our vans are recertified before each trip to ensure your travel
                    plans can go off without a hitch.
                    <br />
                    (Hitch costs extra 😉)
                </p>
                <p className="mt-5 leading-[22px]">
                    Our team is full of vanlife enthusiasts who know firsthand the magic of
                    touring the world on 4 wheels.
                </p>

                <div className="mt-16 rounded-[5px] bg-[#FFCC8D] p-9">
                    <h2 className="text-2xl font-bold leading-[30px]">
                        Your destination is waiting.
                        <br />
                        Your van is ready.
                    </h2>
                    <Link to="/vans" className="mt-6 inline-block rounded-[10px] bg-[#161616] px-6 py-3 font-bold text-white">
                        Explore our vans
                    </Link>
                </div>
            </div>
        </>
    );
}
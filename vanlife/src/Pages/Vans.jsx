import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Vans() {
    const [vans, setVans] = useState([]);

    useEffect(() => {
        fetch("/api/vans")
            .then((res) => res.json())
            .then((data) => setVans(data.vans));
    }, []);

    return (
        <div className="px-7 py-14">
            <h1 className="text-[32px] font-bold">Explore our van options</h1>

            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
                {vans.map((van) => (
                    <Link to={`/vans/${van.id}`} key={van.id} className="flex flex-col">
                        <div key={van.id}>
                            <img src={van.imageUrl} alt={van.name} className="aspect-square w-full rounded-[5px] object-cover" />
                            <div className="mt-2 flex justify-between gap-2 font-semibold">
                                <h2>{van.name}</h2>
                                <p>${van.price}/day</p>
                            </div>
                            <span className="mt-2 inline-block rounded-[5px] bg-[#161616] px-4 py-1 text-sm capitalize text-white">
                                {van.type}
                            </span>
                        </div>
                    </Link>
                    
                ))}
            </div>
        </div>
    );
}
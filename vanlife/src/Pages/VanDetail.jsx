import React from "react"
import { useParams } from "react-router-dom"

const typeColors = {
    simple: "bg-[#E17654]",
    rugged: "bg-[#115E59]",
    luxury: "bg-[#161616]",
}



export default function VanDetail() {
    const params = useParams()
    const [van, setVan] = React.useState(null)

    React.useEffect(() => {
        fetch(`/api/vans/${params.id}`)
            .then(res => {return res.json() })
            .then(data => setVan(data.van))
    }, [params.id])

    if (!van) {
        return <h2 className="p-6 text-xl font-bold">Loading...</h2>
    }
    console.log(van);

    return (
        <div className="mx-auto max-w-md p-6">
            <img
                src={van.imageUrl}
                alt={van.name}
                className="w-full rounded-md"
            />
            <i className={`mt-6 inline-block rounded-md px-6 py-2 font-semibold not-italic capitalize text-[#FFEAD0] ${typeColors[van.type]}`}>
                {van.type}
            </i>
            <h2 className="mt-4 text-3xl font-bold">{van.name}</h2>
            <p className="mt-2">
                <span className="text-2xl font-bold">${van.price}</span>/day
            </p>
            <p className="mt-4 leading-relaxed">{van.description}</p>
            <button className="mt-6 w-full rounded-md bg-[#FF8C38] py-3 font-bold text-white">
                Rent this van
            </button>
        </div>
    )
}
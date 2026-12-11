import { createServer, Model } from "miragejs";

import modestExplorer from "./assets/modest-explorer.jpg";
import beachBum from "./assets/beach-bum.jpg";
import reliableRed from "./assets/reliable-red.jpg";
import dreamfinder from "./assets/dreamfinder.jpg";
import theCruiser from "./assets/the-cruiser.jpg";
import greenWonder from "./assets/green-wonder.jpg";

const vans = [
    { id: "1", name: "Modest Explorer", price: 60, type: "simple", imageUrl: modestExplorer },
    { id: "2", name: "Beach Bum", price: 80, type: "rugged", imageUrl: beachBum },
    { id: "3", name: "Reliable Red", price: 100, type: "luxury", imageUrl: reliableRed },
    { id: "4", name: "Dreamfinder", price: 65, type: "simple", imageUrl: dreamfinder },
    { id: "5", name: "The Cruiser", price: 120, type: "luxury", imageUrl: theCruiser },
    { id: "6", name: "Green Wonder", price: 70, type: "rugged", imageUrl: greenWonder },
];

createServer({
    models: {
        van: Model,
    },

    seeds(server) {
        vans.forEach((van) => server.create("van", van));
    },

    routes() {
        this.namespace = "api";
        this.get("/vans", (schema) => schema.vans.all());
        this.get("/vans/:id", (schema, request) => schema.vans.find(request.params.id));
    },
});
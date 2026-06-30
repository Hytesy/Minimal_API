import fastify from "fastify";
import cors from "@fastify/cors"

const server = fastify({ logger: true })

server.register(cors, {
    origin: "*",
    methods: ["GET"]
})

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" }, 
    { id: 2, name: "Senna", team: "Monster" }
]

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200)

    return [{ id: 1, name: "ferrari" }]
})

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200)

    return drivers
})

interface DriverParams {
    id: string
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id)

    const driver = drivers.find((d) => d.id === id)

    if (!driver) {
        response.type("application/json").code(404)
        return { message: "Driver Not Found" }
    } else {
        response.type("application/json").code(200)
        return { driver }
    }
})

server.listen({ port: 3332 }, () => {
    console.log("Servidor iniciado");

})
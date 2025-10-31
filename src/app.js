import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from '@as-integrations/express5';
import { typeDefs, resolvers } from "../schemas/schema.js";

async function createApp(){

    let app = express()

    let server = new ApolloServer({
        typeDefs, 
        resolvers
    })

    await server.start();

    app.use(
        "/graphql", 
        express.json(),
        expressMiddleware(server));

    return app;
}

export default createApp;
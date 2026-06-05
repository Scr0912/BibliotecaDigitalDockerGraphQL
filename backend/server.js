const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./graphql/schema");
const resolvers = require("./graphql/resolvers");

async function iniciarServidor() {

  await mongoose.connect(
    "mongodb://mongo:27017/biblioteca"
  );

  const app = express();

  app.use(cors());

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  server.applyMiddleware({
    app
  });

  app.listen(4000, () => {
    console.log("Servidor GraphQL iniciado en puerto 4000");
  });
}

iniciarServidor();
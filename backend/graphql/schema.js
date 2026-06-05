const { gql } = require("apollo-server-express");

module.exports = gql`

  type Libro {
    id: ID
    titulo: String
    autor: String
    anio: Int
  }

  type Query {
    libros: [Libro]
  }

  type Mutation {
    crearLibro(
      titulo: String!,
      autor: String!,
      anio: Int!
    ): Libro
  }

`;
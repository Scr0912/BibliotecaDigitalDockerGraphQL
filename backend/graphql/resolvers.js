const Libro = require("../models/Libro");

module.exports = {

  Query: {
    libros: async () => {
      return await Libro.find();
    }
  },

  Mutation: {
    crearLibro: async (_, args) => {

      const libro = new Libro({
        titulo: args.titulo,
        autor: args.autor,
        anio: args.anio
      });

      return await libro.save();
    }
  }

};
// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
// inserindo coódigo do livro
module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: './data/editora.db3'
    },
    useNullAsDefault: true,
    migrations: {
      directory: './data/migrations'
    },
    seeds: {
      directory: './data/seeds'
    }
  },
}
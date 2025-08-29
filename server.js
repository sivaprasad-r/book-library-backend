import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express4';
import bodyParser from 'body-parser';
import cors from 'cors';
import sequelize from './db.js';

const { typeDefs, resolvers } = await import('./schema.js');

const app = express();
const server = new ApolloServer({ typeDefs, resolvers });

// Ensure DB is ready and models are synced before starting GraphQL server
await sequelize.authenticate();
await sequelize.sync();

await server.start();

app.use(
  '/graphql',
  cors(),
  bodyParser.json(),
  expressMiddleware(server)
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
});

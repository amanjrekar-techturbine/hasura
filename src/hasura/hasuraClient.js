import {GraphQLClient} from "graphql-request";

let hasura_graphQL_url = "http://localhost:8080/v1/graphql";

const client = new GraphQLClient(hasura_graphQL_url, {
  headers: {
    'x-hasura-admin-secret': 'your-admin-secret-here', // or use env var
  },
});

export default client;
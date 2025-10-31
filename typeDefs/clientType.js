import {gql} from "graphql-tag"

let clientType = gql`
    type Client{
        name: String!
    }

    type Query {
        getClient: Client
    }

    type Mutation{
        createClient(name: String!): Client
    }

`


export default clientType
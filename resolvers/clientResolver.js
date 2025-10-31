

let userResolver = {
    Query: {
        getClient: () => {
            return {
                name: "Ankit Manjrekar"
            }
        }
    },

    Mutation: {
        createClient: (_, { name }) => {
            return {
                name
            }
        }
    }
}

export default userResolver
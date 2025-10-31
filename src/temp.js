let express = require("express");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
let app = express();

app.use(express.json());

// Services

let hashPassword = async (password) => {
    try {
        return await bcrypt.hash(password, 10);
    } catch (error) {
        throw error
    }
}

let createClient = async (email, password) => {
    try {


        let query = `
        mutation MyMutation($object: clients_insert_input!) {
            insert_clients_one(object: $object) {
                id
            }
        }
    `

        let variables = {
            object: {
                email,
                password
            }
        }

        let response = await fetch("http://localhost:8080/v1/graphql", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                query,
                variables
            })
        })

        let data = await response.json();
        return data.data.insert_clients_one

    } catch (error) {
        throw error
    }
}

let isClientExists = async (email) => {

    const query = `
    query CheckEmail($email: String!) {
      clients(where: {email: {_eq: $email}}) {
        id
        email
        password
      }
    }
  `;


    const variables = { email };

    try {

        const response = await fetch("http://localhost:8080/v1/graphql", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-hasura-admin-secret": "myadminsecretkey"
            },
            body: JSON.stringify({
                query,
                variables
            })
        });

        let data = await response.json();

        let clients = data.data.clients

        return clients

    } catch (error) {
        throw error;
    }
}

// Routes

app.post("/insert_client", async (req, res) => {

    try {
        let data = req.body.input.input



        let hashedPassword = await hashPassword(data.password);

        let client = await createClient(data.email, hashedPassword);

        console.log({ clientId: client.id })

        return res.status(200).json({ clientId: client.id });

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message });

    }
})

app.post("/login", async (req, res) => {
    try {

        let { email, password } = req.body;

        let client = await isClientExists(email);

        if (!client.length) {
            return res.status(404).json({ message: "No Client Found" });
        }

        let payload = {
            "https://hasura.io/jwt/claims": {
                "x-hasura-default-role": "user",
                "x-hasura-allowed-roles": ["user", "admin"],
                "x-hasura-user-id": client[0].id
            }
        }

        let accessToken = jwt.sign(payload, "oursupersecretsupersecurekey1234567890");

        return res.status(200).json({ jwt: accessToken });



        // console.log(client)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message });
    }
})

app.listen(3000, () => {
    console.log("Server is started at port 3000");
})
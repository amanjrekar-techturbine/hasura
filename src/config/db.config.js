import { Pool } from "pg";

let pool = new Pool({
    host : "localhost",
    user : "postgres",
    password : "postgrespassword",
    port : 5432,
    database : "postgres"
})

pool
    .connect()
    .then((client)=>{
        console.log("Postgres connection established");
        client.release();
    })
    .catch((err)=>{
        console.log(err);
    })

export default pool;
import createApp from "./app.js"
import pool from "./config/db.config.js"

(async () => {

    // await connectDB();
    let app = await createApp()

    app.listen(3000, ()=>{
        console.log("ExpressJS Server started at port 3000")
    })
})();
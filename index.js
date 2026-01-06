const app = require("./app")
const dotenv = require("dotenv")
const connectToDatabase = require("./config/db")


dotenv.config()
const port = process.env.PORT || 7000

connectToDatabase()
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})


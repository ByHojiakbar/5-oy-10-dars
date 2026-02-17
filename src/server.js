
require("dotenv").config();
const express = require("express");
const dbConnection = require("./lib/db.service");
const mainRouter = require("./router/main.routes");
const swaggerui = require("swagger-ui-express");
const swaggerConfig = require("./lib/swagger.config");
const app = express();
app.use(express.json())
app.use("/api-docs", swaggerui.serve, swaggerui.setup(swaggerConfig))
dbConnection().catch(()=> process.exit(1))
app.use("/api", mainRouter)
let PORT = process.env.PORT;
app.listen(PORT, (console.log(`Server is running on ${PORT}`)
))

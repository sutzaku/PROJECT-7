const express = require("express")
const app = express()
const port = 3000

const errorHandler = require('../src/middleware/errorHandler')
const router = require("./router/router")

app.use(express.json())
app.use("/", router)
app.use(errorHandler)

app.listen(port, () => {
  console.log(`server berhasil berjalan di port ${port}`)
})

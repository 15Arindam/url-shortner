const express = require('express')
const urlRoute = require("./routes/url")
const { connectToMongoDB } = require('./connect')
const URL = require('./models/url')

const app = express()
const PORT = 8000

connectToMongoDB('mongodb-url')
.then(() => console.log('DB connected'))

app.use(express.json())
app.use("/url", urlRoute)

app.get("/:shortId", async (req, res) => {
    const shortId =  req.params.shortId
    URL.findById(shortId)
    const entry = await URL.findOneAndUpdate({shortId}, {
        $push: {
            visitHistory: {
                timeStamp: Date.now()
            }
        }
    })
    res.redirect(entry.redirectURL)
})

app.listen(PORT, () => console.log(`Server running on PORT: ${PORT}`))
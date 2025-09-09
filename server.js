const app = require('./app')
const env = require('dotenv').config('.env')
const port = process.env.PORT
console.log(port);

app.listen(port, () => {
    console.log(`listining to port ${port}`);
})
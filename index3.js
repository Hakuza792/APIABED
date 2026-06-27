const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {

    const a = req.query.a
    const b = req.query.b
    const op = req.query.op


    if (op === "+") {
        result = parseInt(a) + parseInt(b)
    }
    else if (op === "-") {
        result = parseInt(a) - parseInt(b)
    }
    else if (op === "*") {
        result = parseInt(a) * parseInt(b)
    }
    else if (op === "/") {
        result = parseInt(a) / parseInt(b)
    }

    res.json({
        result: result
    })
})

app.listen(4000, () => {
    console.log('Server is running on port 4000');
})
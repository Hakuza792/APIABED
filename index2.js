const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {

    const a = req.query.a
    const b = req.query.b
    const op = req.query.op

    const NumA = parseInt(a)
    const NumB = parseInt(b)

    let result

    if (isNaN(NumA) || isNaN(NumB)) {
        result = "Please enter numbers only"
    }

    else if (NumA <= 0 || NumB <= 0) {
        result = "Please put positive numbers"
    }
    else if (op === "+") {
        result = NumA + NumB
    }
    else if (op === "-") {
        result = NumA - NumB
    }
    else if (op === "*") {
        result = NumA * NumB
    }
    else if (op === "/") {
        result = NumA / NumB
    }
    else {
        result = "Error"
    }

    res.json({
        result: result
    })
})

app.listen(4000, () => {
    console.log('Server is running on port 4000');
})
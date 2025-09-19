import 'dotenv/config'
import express from 'express'
import getTasks from './routes/get.js'
import deleteTask from './routes/delete.js'
import upsertTask from './routes/upsert.js'
import cors from 'cors'


const app = express()
const corsOptions = {
    origin: ['http://localhost:3000/'],
    optionsSuccessStatus: 200 // Some legacy browsers (IE11, various SmartTVs) choke on 204
};
app.use(cors())
app.use(express.json())

app.use('/tasks', getTasks)
app.use('/deleteTask', deleteTask)
app.use('/upsertTask', upsertTask)


const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
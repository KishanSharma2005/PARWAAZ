const express = require('express')
const app = express() 
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'));

const indexRouter = require('./routes/index.routes')
app.use ('/', indexRouter)

const quizRouter = require('./routes/quiz.routes')
app.use ('/Q', quizRouter)

app.set('view engine','ejs')



const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
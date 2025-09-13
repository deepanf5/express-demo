const express = require('express')
const app = express()


const genres = [
    {id:1,name:'Action'},
    {id:2,name:'comdey'},
    {id:3,name:'sci-fi'},
    {id:4,name:'drama'},
    {id:3,name:'advanger'},

]


app.use(express.json())


app.get('/',(req,res) => {
    if(req.url === '/') {
        res.send('Hello Express')
        res.end()
    }
})


app.get('/api/genres',(req,res) => {
    
    res.send(genres)
    res.end()

})

app.get('/api/genres/:id',(req,res) => {
    
    const id = parseInt(req.params.id)
    const movie = genres.find(g => g.id === id)
    res.send(movie)
    res.end()
})

app.post('/api/genres',(req,res) => {

    const movie = {
        id:genres.length + 1,
        name:req.body.name
    }
    genres.push(movie)
    res.send(movie)
})

app.put('/api/genres/:id',(req,res) => {

    const id = parseInt(req.params.id)
    const movie = genres.find(g => g.id === id)
    movie.name = req.body.name
    res.send(movie)
    res.end()

})


app.delete('/api/genres/:id',(req,res) => {

    const id = parseInt(req.params.id)
    const movie = genres.find(g => g.id === id)
    genres.splice(id,1)
    res.send(movie)
    res.end()

})


app.listen(5000,() => {
    console.log('Listning on port 5000')
})
const express = require('express');
const app = express()
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors');
dotenv.config()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'passop'
const port = 3000

client.connect()
app.use(bodyparser.json())
app.use(cors());

//get all pwds
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passop');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

//save pwds
app.post('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('passop');
    const findResult = await collection.insertOne(password)
    res.send({success:true,result:findResult})
})

//delete pwds
app.delete('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('passop');
    const findResult = await collection.deleteOne(password)
    res.send({success:true,result:findResult})
})

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})
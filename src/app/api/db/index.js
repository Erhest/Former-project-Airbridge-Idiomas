const mongoose = require('mongoose');

const USER = 'airbridge'
const PASSWORD = 'airbridgeidiomas'
const HOST = 'airbridge.fgzw64a.mongodb.net/'
const DB = 'airbridge'

const uri = `mongodb+srv://${USER}:${PASSWORD}@${HOST}?retryWrites=true&w=majority&appName=${DB}`;

mongoose.connect(uri, {})
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

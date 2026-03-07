const express = require('express');
const router = express.Router();
const {readFile, writeFile} = require('fs').promises;

router.get('/', (req, res) =>{
    res.send('Words Home Page');
});

// Word of the Day route
router.get('/wotd', async (req, res) =>{
    let wordArray = await getWordFromDictionary();
    let [word, part, definition] = wordArray;
    res.render('wotd', {word:word, part:part, definition:definition});
});

// All Words route
router.get('/allwords', async (req, res) =>{
    try{
        const data = await readFile('resources/allwords.txt', 'utf8');
        let lines = data.split('\n');
        lines.sort();
        let firstLine = lines[0];
        let wordArray = firstLine.split('\t');
        let [word, part, definition] = wordArray;
        res.render('allwords', {word:word, part:part, definition:definition});
    } catch(err){
        console.log("There was an error reading this file:", err);
    }
});

// Function to get random word
let getWordFromDictionary = async() =>{
    try{
        const data = await readFile('resources/allwords.txt', 'utf8');
        let lines = data.split('\n');
        let randomNumber = parseInt(Math.random()*lines.length);
        let randomLine = lines[randomNumber];
        let wordArray = randomLine.split('\t');
        console.log(wordArray);
        return wordArray;
    } catch(err){
        console.log("There was an error reading this file:", err);
    }
};
module.exports = router;
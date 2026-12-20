import express from 'express'

const route = express.Router();

route.get("/", (req, res) => {
    res.send('Notes API is running')
});

export default route;
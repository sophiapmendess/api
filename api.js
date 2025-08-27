import express from "express";
import cors from "cors";

const api = express();
api.use(cors());
api.use(express.json());

api.get('/status' , (req,resp) => {
    resp.send("Ta funfando")
})

api.get('/agenda' , (req,resp) => {

    resp.send([
        {"evento":"aula 05", "data":"31-10"},
        {"evento":"aula 06", "data":"01-11"}
    ])
})

api.listen(3000, () => console.log('rodando'))
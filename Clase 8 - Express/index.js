const express = require("express");

const app = express();

app.get("/",(req,res) => {
    res.send(" Mi primer servidor con express ");
});

app.listen(8080, () => {
    console.log("El servidor estacorriendo");
});



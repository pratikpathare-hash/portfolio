var express = require("express");
var router = express.Router();

router.get("/",(req,res)=>{
    res.render("portfolio.ejs");
})

module.exports = router ;
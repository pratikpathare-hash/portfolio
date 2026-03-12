var express = require("express");
var app = express();

var user = require("./router/user.js")
var admin = require("./router/admin.js")
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));
app.use("/",user);
app.use("/admin",admin);

app.listen(1000);
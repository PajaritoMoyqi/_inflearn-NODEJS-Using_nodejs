const { request } = require("express");

var express = require('express');
var app = express();

var p1 = require('./example_routing/p1')(app); //여기서 정의된 것들을 routing file로 옮겨줄 수 있음.
app.use('/p1', p1);

var p2 = require('./example_routing/p2');
app.use('/p2', p2)

app.listen(8080, function(){
  console.log('Go to routing examples')
})
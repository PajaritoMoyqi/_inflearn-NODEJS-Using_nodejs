var express = require('express');

var routerP2 = express.Router();


routerP2.get('/r1', function(req, res){
  res.send('P2R1')
})
routerP2.get('/r2', function(req, res){
  res.send('P2R2')
})

module.exports = routerP2;
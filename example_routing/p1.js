var express = require('express');

var routerP1 = express.Router();

module.exports = function(app){
  routerP1.get('/r1', function(req, res){
    res.send('P1R1')
  })
  routerP1.get('/r2', function(req, res){
    res.send('P1R2')
  })
  return routerP1;
}
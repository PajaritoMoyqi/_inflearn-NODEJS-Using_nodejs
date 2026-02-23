var sum = require('./lib/sum');
const { request } = require('express');
console.log(sum(1,2));

var cal = require('./lib/calculator')
console.log(cal.sum(1,2));
console.log(cal.avg(1,2));
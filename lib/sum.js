
function _sum(a,b){
  return a+b
} // 숨겨진 함수가 된다.

module.exports = function(a,b){
  return _sum(a,b);
}


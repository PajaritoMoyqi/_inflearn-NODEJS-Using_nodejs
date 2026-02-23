var md5 = require('md5');
console.log(md5('javascript'));
console.log(md5('1234'));

//단방향 암호화 방법; 1234->'faeofiaq3rq2ri2jo1' 같은 내용이 되는 것은 알지만 'faeofiaq3rq2ri2jo1'가 다시 뭐가 되는지는 모른다.

var bkfd2Password = require("pbkdf2-password");
var hasher = bkfd2Password();
var opts = {
  password: "1234"
};

hasher(opts, function(err, pass, salt, hash) {
  console.log(err, pass, salt, hash);
});
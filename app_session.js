var express = require('express');
var session = require('express-session'); // session은 메모리에 내용을 메모리에 저장한다 배포시에는 DB에 저장하도록 해줄 것!
var bodyParser = require('body-parser'); // post 방식으로 온 것을 받을 때를 위해서 깔았습니다.
var bkfd2Password = require('pbkdf2-password');
var hasher = bkfd2Password();

var app = express();
app.use(bodyParser.urlencoded({extended: false}));
app.use(session({
  secret: 'RandomString',
  resave: false, 
  saveUninitialized: true
}));


app.get('/auth/login', function(req, res){
  var output = `
    <h1>Login</h1>
    <form action="/auth/login" method="post">
      <p>
        <input type="text" name="username" placeholder="username">
      </p>
      <p>
        <input type="password" name="password" placeholder="password">
      </p>
      <p>
        <input type="submit">
      </p>
    </form>
  `;

  res.send(output);
});
app.post('/auth/login', function(req, res){
  var user = {
    username: 'username',
    password: 'longpassword',
    nickname: 'nickname'
  }
  var uname = req.body.username;
  var pwd = req.body.password;
  if(uname === user.username && pwd === user.password){
    req.session.displayName = user.nickname;
    res.redirect('/welcome')
  }else{
    res.send('Are U enemy? <a href="/auth/login">Go to Login page</a>');
  }
});
app.get('/auth/logout', function(req, res){
  delete req.session.displayName;
  res.redirect('/welcome');
})

app.get('/welcome', function(req, res){
  if(req.session.displayName){
    res.send(`
      <h1>Hello, ${req.session.displayName}</h1>
      <a href="/auth/logout">Logout</a>
    `)
  }else{
    res.send(`
      <h1>Welcome</h1>
      <a href="/auth/login">Login</a>
    `)
  };
});

app.get('/count', function(req, res){
  if(req.session.count){
    req.session.count++;
  }else{
    req.session.count = 1;
  }
  res.send('count: ' + req.session.count);
});

app.get('/tmp', function(req, res){
  res.send('result: ' + req.session.count);
});

app.listen(8080, function(){
  console.log('let us do it')
});
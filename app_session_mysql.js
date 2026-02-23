var express = require('express');
var session = require('express-session'); // session은 메모리에 내용을 메모리에 저장한다 배포시에는 DB에 저장하도록 해줄 것!
var MySQLStore = require('express-mysql-session')(session);
var bodyParser = require('body-parser'); // post 방식으로 온 것을 받을 때를 위해서 깔았습니다.
var bkfd2Password = require('pbkdf2-password');
var hasher = bkfd2Password();
var mysql = require('mysql');
var db = mysql.createConnection({
  host: 'host',
  user: 'id',
  password: 'pw',
  database: 'id'
});
db.connect();

var app = express();
app.use(bodyParser.urlencoded({extended: false}));
app.use(session({
  secret: 'RandomString',
  resave: false, 
  saveUninitialized: true,
  store: new MySQLStore({
    host: 'host',
    port: 3456,
    user: 'id',
    password: 'pw',
    database: 'id'
  })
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
  var uname = req.body.username;
  var pwd = req.body.password;
  var sql = 'SELECT * FROM users WHERE authId=?'
  db.query(sql, ['local:'+uname], function(err, results){
    if(err){
      res.send('There is a problem. Try agian.');
    }
    var user = results[0];
    return hasher({password: pwd, salt: user.salt}, function(err, pass, salt, hash){
      if(hash === user.password){
        req.session.displayName = user.nickname;
        req.session.save(function(){
          res.redirect('/welcome');
        })
      }else{
        res.send('Who are you? <a href="/auth/login">Login</a>')
      }
    });
  });
  // for(var i=0; i<users.length; i++){
  //   var user = users[i];
  //   if(uname === user.username){
  //     return hasher({password: pwd, salt: user.salt}, function(err, pass, salt, hash){
  //       if(hash === user.password){
  //         req.session.displayName = user.nickname;
  //         req.session.save(function(){
  //           res.redirect('/welcome');
  //         }) //hasher는 콜백 함수를 인자로 받고 있어서 우선 hasher가 다 끝나고 for문도 다 돌고 밖에 있는 코드까지 다 돈 다음에 콜백 함수가 실행된다. 그러면 안 된다! 그래서 앞에 return(함수 실행을 끝낸다)을 써준다
  //       }else{
  //         res.send('Who are you? <a href="/auth/login">Login</a>');
  //       } 
  //     });
  //   }
  // }
  
});
var users = [
  {
    username: 'username',
    password: 'longpw',
    salt: 'RandomString',
    nickname: 'nickname'
  }
]
app.get('/auth/logout', function(req, res){
  delete req.session.displayName;
  req.session.save(function(){
    res.redirect('/welcome');  // 위의 코드가 다 실행되고 난 후에 리다이렉팅을 하기 위해 session의 save 함수를 사용하였습니다.
  });
});

app.get('/auth/register', function(req, res){
  var output = `
    <h1>Register</h1>
    <form action="/auth/register" method="post">
      <p>
        <input type="text" name="username" placeholder="username">
      </p>
      <p>
        <input type="password" name="password" placeholder="password">
      </p>
      <p>
        <input type="text" name="nickname" placeholder="nickname">
      </p>
      <p>
        <input type="submit">
      </p>
    </form>
  `;
  res.send(output);
})
app.post('/auth/register', function(req, res){
  hasher({password: req.body.password}, function(err, pass, salt, hash){
    var user = {
      authId: 'local:'+req.body.username,
      username: req.body.username,
      password: hash,
      salt: salt,
      nickname: req.body.nickname
    }
    var sql = 'INSERT INTO users SET ?'
    db.query(sql, user, function(err, results){
      if(err){
        console.log(err);
        res.status(500);
      }else{
        req.session.displayName = req.body.nickname;
        req.session.save(function(){
          res.redirect('/welcome');
        })
      }
    })
    // users.push(user);
    // })
  })
  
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
      <a href="/auth/register">Register</a>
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
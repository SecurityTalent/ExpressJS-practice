const express = require('express');
const path = require('path');


const app = express();

app.listen(3000, () => {
    console.log("Server Connection is runing PORT 3000")
})


// ! ExpressJS Response Methods 


app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: false}))



app.get('/', (req, res) => {
    const user = [
        {
            name: "Mehedi",
            age: 23,
        },
        {
            name: "hacker",
            age: 45
        }
    ];

    res.jsonp(user);
});


// app.get('/about', (req, res) => {
//     res.redirect(301, 'https://securitytalent.net')
// })


// app.get('/about', (req, res) => {
//     res.redirect('/user')
// })
// app.get('/user', (req, res) => {
//     res.render('user')
// })


// app.get('/download', (req, res) => {
//     res.download(__dirname, 'test.txt', 'document.txt');
// });

// app.get('/download', (req, res) => {
//     res.sendFile(path.join(__dirname, 'test.txt'));
// });


// app.get('/end', (req, res) => {
//     res.write("this tis Test")
//     res.end()
// })

// app.get('/errer', (req, res) => {
//     res.sendStatus(200)

// })

// app.get('/errer', (req, res) => {
//     res.status(200).send("<h1>Hello 200 Ok status </h1>")

// })

// app.get('/check', (req, res) => {
//     res.set('custon-header', 'password')
//     console.log(res.get('custon-header'))

//     res.send('Custom Header set')
// })



// app.get('/check', (req, res) => {

//     console.log(res.headersSent)

//     res.status(200).send("<h1>Hello 200 Ok status </h1>")
//     console.log(res.headersSent)
// })






// app.get('/', (req, res) => {
//     res.send("<h1>Welcome to Home</h1>")
// })


// app.get('/', (req, res) => {
//     res.send(
//         {
//         name: "Mehedi",
//         age: 23
//     }
//     )
// })






// app.get('/about', (req, res) => {
//     res.send("<h1>Welcome to About</h1>")
// })

// app.get('/user/:userId/book/:bookId', (req, res) => {
//     res.send(req.params)
//     // /user/10/book/55

// })

// app.get('/user/:userId/book-:bookId', (req, res) => {
//     res.send(req.params)
//     // /user/10/book-55
// })

// app.get('/search', (req, res) => {
//     const name = req.query.name
//     const age = req.query.age

//     res.send(`search result for name: ${name}, age: ${age}`)
//     // search?name=Mehedi&age=26


//     // res.send(req.query)
//     // search?Name=Mehedi
//     // search?Name=Mehedi&age=26
// })







// ! ExpressJS Request Properties & Methods   

// app.post('/about', (req,res) => {
//     res.send(req.body)
// })

// app.get('/about', (req,res) => {
//     res.send(req.ip)
// })

// app.get('/about', (req,res) => {
//     res.send(req.method)
// })

// app.get('/about', (req,res) => {
//     res.send(req.method)
// })

// app.get('/about', (req,res) => {
//     res.send(req.path)
// })

// app.get('/about', (req,res) => {
//     res.send(req.protocol)
// })

// app.get('/about', (req,res) => {
//     res.send(req.secure)
// })


// app.get('/about', (req,res) => {
//     res.send(req.route)
// })

// app.get('/about/:id', (req,res) => {
//     res.send(req.route)
// })


// app.get('/about/:id', (req,res) => {
//     res.send(req.route)
// })


// app.get('/about/', (req,res) => {
//     if(req.accepts('html')){
//         res.send("<h1>Hello HTML</h1>")
//     }
//     else if(req.accepts('json')){
//        res.send({massage: "Hello JSON"})
//     }
//     else if(req.accepts('xml')){
//        res.send("<h1>Hello XML</h1>")
//     }
//     else if(req.accepts('xml')){
//        res.send("<massage>Hello XML</massage>")
//     }
//     else{
//         res.send("content type not supported")
//     }
// })


// app.get('/about', (req, res) => {
//     res.send(req.headers);
// });

// app.get('/about', (req, res) => {
//     res.send(req.headers.host);
// });


// app.get('/about', (req, res) => {
//     res.send(req.get("host"))
// })



app.post('/about', (req, res) => {
    if (req.is('application/json')) {
        res.send("You sent JSON data");
    } 
    else if (req.is('text/html')) {
        res.send("You sent HTML data");
    } 
    else {
        res.status(415).send("Unsupported Content-Type");
    }
});








// Time: 07 NO 







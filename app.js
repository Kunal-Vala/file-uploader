const express = require('express')
const path =  require('node:path')
const session = require('express-session')
const passport = require('passport')
const PrismaSessionStore = require("@quixo3/prisma-session-store").PrismaSessionStore;
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
require('dotenv').config()
require('./config/passportConfig')(passport)





const app = express()

app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended:true}))


app.set('views', path.join(__dirname, 'views'))
app.set("view engine", 'ejs')

const expressLayouts = require("express-ejs-layouts");
app.use(expressLayouts);
app.set("layout", "layout");







// ---- SESSION CONFIG ----

app.use(
    session({
        secret : process.env.SESSION_SECRET || 'supersecret',
        resave : false,
        saveUninitialized : false,
        cookie : {
            maxAge : 1000 * 60 * 60 * 24,            //1 day
        },
        store : new PrismaSessionStore(prisma , {
            checkPeriod : 2 * 60 * 1000,              // clean up every 2 minutes
            dbRecordIdIsSessionId : true,
        })
    })
)



// ---- PASSPORT ----


app.use(passport.initialize());
app.use(passport.session());



const authRoutes = require("./routes/authRoute");
app.use("/", authRoutes);

const uploadRoutes = require('./routes/fileRouter')
app.use('/files',uploadRoutes)

const folderRoutes = require('./routes/folderRoute')
app.use('/folders',folderRoutes)

const port = 3000
app.listen(port, () => console.log(`listening on port ${port}!`))


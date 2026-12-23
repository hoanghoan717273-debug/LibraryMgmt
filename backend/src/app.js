const express=require('express');
const cors=require('cors');
const helmet=require('helmet');
const rateLimit=require('express-rate-limit');
const {corsOrigins,rateLimitMax,authRateLimitMax}=require('./config/env');
const {notFound,errorHandler}=require('./utils/http');
const app=express();

app.set('trust proxy',1);
app.use(helmet());
app.use(cors({origin:corsOrigins.includes('*')?'*':corsOrigins}));
app.use(express.json({limit:'1mb'}));
app.use(express.urlencoded({extended:false}));
app.use('/api',rateLimit({windowMs:15*60*1000,limit:rateLimitMax,standardHeaders:true,legacyHeaders:false}));
app.use(['/api/auth/login','/api/auth/register'],rateLimit({windowMs:15*60*1000,limit:authRateLimitMax,skipSuccessfulRequests:true,standardHeaders:true,legacyHeaders:false}));

app.get('/health',async(req,res)=>{
  try {
    const {checkDatabase}=require('./config/database');
    await checkDatabase();
    res.json({success:true,service:'librarymgmt-backend',database:'connected',timestamp:new Date().toISOString()});
  } catch (err) {
    console.error('Health check failed:',err.message);
    res.status(503).json({success:false,service:'librarymgmt-backend',database:'disconnected'});
  }
});
app.use('/api/auth',require('./routes/auth.routes'));
app.use('/api/books',require('./routes/books.routes'));
app.use('/api',require('./routes/catalog.routes'));
app.use('/api/book-copies',require('./routes/copies.routes'));
app.use('/api/borrow-records',require('./routes/borrow.routes'));
app.use('/api/users',require('./routes/users.routes'));
app.use(notFound);
app.use(errorHandler);
module.exports=app;
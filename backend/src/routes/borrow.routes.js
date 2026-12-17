const router=require('express').Router();
const {pool}=require('../config/database');
const {asyncHandler,HttpError}=require('../utils/http');
const {authenticate,authorize}=require('../middleware/auth');
const {required,positiveId}=require('../middleware/validate');

router.get('/',authenticate,asyncHandler(async(req,res)=>{
  const own=req.user.role==='MEMBER';
  const [rows]=await pool.execute(
    `SELECT br.*,u.username,u.full_name,bc.barcode,b.title FROM borrow_records br
     JOIN users u ON u.id=br.user_id JOIN book_copies bc ON bc.id=br.copy_id JOIN books b ON b.id=bc.book_id
     ${own?'WHERE br.user_id=?':''} ORDER BY br.id DESC`,
    own?[req.user.id]:[]
  );
  res.json({success:true,data:rows});
}));
router.post('/',authenticate,asyncHandler(async(req,res)=>{
  required(req.body,['copy_id','due_date']);
  const userId=req.user.role==='MEMBER'?req.user.id:(req.body.user_id||req.user.id);
  const [r]=await pool.execute(
    `INSERT INTO borrow_records(user_id,copy_id,borrow_date,due_date,status) VALUES(?,?,CURRENT_TIMESTAMP,?,'BORROWED')`,
    [positiveId(userId,'user_id'),positiveId(req.body.copy_id,'copy_id'),req.body.due_date]
  );
  res.status(201).json({success:true,data:{id:r.insertId,status:'BORROWED'}});
}));
router.patch('/:id/return',authenticate,asyncHandler(async(req,res)=>{
  const id=positiveId(req.params.id);
  const [rows]=await pool.execute('SELECT id,user_id,status FROM borrow_records WHERE id=?',[id]);
  const record=rows[0];
  if(!record) throw new HttpError(404,'Borrow record not found.');
  if(req.user.role==='MEMBER' && record.user_id!==req.user.id) throw new HttpError(403,'You cannot return another member’s loan.');
  if(record.status!=='BORROWED') throw new HttpError(409,'Only BORROWED records can be returned.');
  await pool.execute(`UPDATE borrow_records SET status='RETURNED',return_date=CURRENT_TIMESTAMP WHERE id=?`,[id]);
  res.json({success:true,message:'Book returned.'});
}));
router.patch('/:id/lost',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  const id=positiveId(req.params.id);
  const [r]=await pool.execute(`UPDATE borrow_records SET status='LOST',return_date=NULL WHERE id=? AND status='BORROWED'`,[id]);
  if(!r.affectedRows) throw new HttpError(404,'Active borrow record not found.');
  res.json({success:true,message:'Borrow record marked as LOST.'});
}));
module.exports=router;

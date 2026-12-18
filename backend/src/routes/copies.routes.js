const router=require('express').Router();
const {pool}=require('../config/database');
const {asyncHandler,HttpError}=require('../utils/http');
const {authenticate,authorize}=require('../middleware/auth');
const {required,positiveId}=require('../middleware/validate');

router.get('/',asyncHandler(async(req,res)=>{
  const bookId=req.query.book_id?positiveId(req.query.book_id,'book_id'):null;
  const [rows]=await pool.execute(
    `SELECT bc.*,b.title FROM book_copies bc JOIN books b ON b.id=bc.book_id ${bookId?'WHERE bc.book_id=?':''} ORDER BY bc.id DESC`,
    bookId?[bookId]:[]
  );
  res.json({success:true,data:rows});
}));
router.post('/',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  required(req.body,['book_id','barcode']);
  const [r]=await pool.execute('INSERT INTO book_copies(book_id,barcode,status,acquired_at) VALUES(?,?,?,?)',
    [positiveId(req.body.book_id,'book_id'),req.body.barcode.trim(),req.body.status||'AVAILABLE',req.body.acquired_at||null]);
  res.status(201).json({success:true,data:{id:r.insertId}});
}));
router.patch('/:id/status',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  const status=req.body.status;
  if(!['AVAILABLE','MAINTENANCE','LOST'].includes(status)) throw new HttpError(400,'Allowed manual statuses: AVAILABLE, MAINTENANCE, LOST.');
  const [r]=await pool.execute('UPDATE book_copies SET status=? WHERE id=?',[status,positiveId(req.params.id)]);
  if(!r.affectedRows) throw new HttpError(404,'Book copy not found.');
  res.json({success:true,message:'Copy status updated.'});
}));
module.exports=router;

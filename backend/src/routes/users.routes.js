const router=require('express').Router();
const {pool}=require('../config/database');
const {asyncHandler,HttpError}=require('../utils/http');
const {authenticate,authorize}=require('../middleware/auth');
const {positiveId}=require('../middleware/validate');

router.get('/',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  const [rows]=await pool.query('SELECT id,username,email,full_name,phone,role,account_status,created_at FROM users ORDER BY id DESC');
  res.json({success:true,data:rows});
}));
router.patch('/:id/status',authenticate,authorize('ADMIN'),asyncHandler(async(req,res)=>{
  const status=req.body.account_status;
  if(!['ACTIVE','INACTIVE','SUSPENDED'].includes(status)) throw new HttpError(400,'Invalid account_status.');
  const [r]=await pool.execute('UPDATE users SET account_status=? WHERE id=?',[status,positiveId(req.params.id)]);
  if(!r.affectedRows) throw new HttpError(404,'User not found.');
  res.json({success:true,message:'User status updated.'});
}));
module.exports=router;

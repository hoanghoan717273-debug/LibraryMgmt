const router=require('express').Router();
const {pool}=require('../config/database');
const {asyncHandler,HttpError}=require('../utils/http');
const {authenticate,authorize}=require('../middleware/auth');
const {required,positiveId}=require('../middleware/validate');

function catalog(table, nameField, route) {
  router.get(`/${route}`,asyncHandler(async(req,res)=>{
    const [rows]=await pool.query(`SELECT * FROM ${table} ORDER BY ${nameField}`);
    res.json({success:true,data:rows});
  }));
  router.post(`/${route}`,authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
    required(req.body,[nameField]);
    const [r]=await pool.execute(`INSERT INTO ${table} (${nameField},${table==='authors'?'biography':'description'}) VALUES (?,?)`,
      [req.body[nameField].trim(),req.body[table==='authors'?'biography':'description']||null]);
    res.status(201).json({success:true,data:{id:r.insertId}});
  }));
  router.delete(`/${route}/:id`,authenticate,authorize('ADMIN'),asyncHandler(async(req,res)=>{
    const [r]=await pool.execute(`DELETE FROM ${table} WHERE id=?`,[positiveId(req.params.id)]);
    if(!r.affectedRows) throw new HttpError(404,'Record not found.');
    res.json({success:true,message:'Deleted.'});
  }));
}
catalog('authors','author_name','authors');
catalog('categories','category_name','categories');
module.exports=router;

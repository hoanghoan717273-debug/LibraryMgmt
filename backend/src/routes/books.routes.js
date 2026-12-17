const router = require('express').Router();
const { pool } = require('../config/database');
const { asyncHandler, HttpError } = require('../utils/http');
const { authenticate, authorize } = require('../middleware/auth');
const { required, positiveId } = require('../middleware/validate');

router.get('/', asyncHandler(async (req,res) => {
  const page=Math.max(1,Number(req.query.page)||1), limit=Math.min(100,Math.max(1,Number(req.query.limit)||20)), offset=(page-1)*limit;
  const q=`%${String(req.query.q||'').trim()}%`;
  const [rows]=await pool.execute(
    `SELECT b.*, (SELECT COUNT(*) FROM book_copies bc WHERE bc.book_id=b.id) AS total_copies,
      (SELECT COUNT(*) FROM book_copies bc WHERE bc.book_id=b.id AND bc.status='AVAILABLE') AS available_copies,
      (SELECT GROUP_CONCAT(a.author_name ORDER BY a.author_name SEPARATOR ', ') FROM book_authors ba JOIN authors a ON a.id=ba.author_id WHERE ba.book_id=b.id) AS authors,
      (SELECT GROUP_CONCAT(c.category_name ORDER BY c.category_name SEPARATOR ', ') FROM book_categories bcat JOIN categories c ON c.id=bcat.category_id WHERE bcat.book_id=b.id) AS categories
     FROM books b WHERE (?='' OR b.title LIKE ? OR b.isbn LIKE ? OR b.publisher LIKE ?)
     ORDER BY b.id DESC LIMIT ? OFFSET ?`,
    [String(req.query.q||'').trim(),q,q,q,limit,offset]
  );
  res.json({success:true,data:rows,pagination:{page,limit}});
}));
router.get('/:id', asyncHandler(async(req,res)=>{
  const id=positiveId(req.params.id);
  const [rows]=await pool.execute('SELECT * FROM books WHERE id=?',[id]);
  if(!rows[0]) throw new HttpError(404,'Book not found.');
  const [[authors],[categories],[copies]]=await Promise.all([
    pool.execute('SELECT a.* FROM authors a JOIN book_authors ba ON ba.author_id=a.id WHERE ba.book_id=?',[id]),
    pool.execute('SELECT c.* FROM categories c JOIN book_categories bc ON bc.category_id=c.id WHERE bc.book_id=?',[id]),
    pool.execute('SELECT id,barcode,status,acquired_at FROM book_copies WHERE book_id=? ORDER BY id',[id])
  ]);
  res.json({success:true,data:{...rows[0],authors,categories,copies}});
}));
router.post('/',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  required(req.body,['title']);
  const {title,isbn,publisher,publication_year,language,description,cover_url,author_ids=[],category_ids=[]}=req.body;
  const conn=await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [r]=await conn.execute(
      `INSERT INTO books(title,isbn,publisher,publication_year,language,description,cover_url) VALUES(?,?,?,?,?,?,?)`,
      [title,isbn||null,publisher||null,publication_year||null,language||'Vietnamese',description||null,cover_url||null]
    );
    for(const aid of author_ids) await conn.execute('INSERT INTO book_authors(book_id,author_id) VALUES(?,?)',[r.insertId,positiveId(aid,'author_id')]);
    for(const cid of category_ids) await conn.execute('INSERT INTO book_categories(book_id,category_id) VALUES(?,?)',[r.insertId,positiveId(cid,'category_id')]);
    await conn.commit(); res.status(201).json({success:true,data:{id:r.insertId}});
  } catch(e){await conn.rollback();throw e;} finally{conn.release();}
}));
router.put('/:id',authenticate,authorize('LIBRARIAN','ADMIN'),asyncHandler(async(req,res)=>{
  const id=positiveId(req.params.id);
  const allowed=['title','isbn','publisher','publication_year','language','description','cover_url'];
  const fields=allowed.filter(k=>req.body[k]!==undefined);
  if(!fields.length) throw new HttpError(400,'No editable fields supplied.');
  const vals=fields.map(k=>req.body[k]);
  await pool.execute(`UPDATE books SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...vals,id]);
  res.json({success:true,message:'Book updated.'});
}));
router.delete('/:id',authenticate,authorize('ADMIN'),asyncHandler(async(req,res)=>{
  await pool.execute('DELETE FROM books WHERE id=?',[positiveId(req.params.id)]);
  res.json({success:true,message:'Book deleted.'});
}));
module.exports=router;

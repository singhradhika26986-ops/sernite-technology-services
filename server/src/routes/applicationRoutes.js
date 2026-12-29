const express = require('express');
const Application = require('../models/Application');
const Career = require('../models/Career');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const router = express.Router();
router.get('/mine', protect, async (req,res,next)=>{
 try {
  const items = req.accountType === 'user' ? await Application.find({user:req.user._id}).populate('job','title').sort({createdAt:-1}) : [];
  return res.json({success:true,data:items});
 } catch(err){next(err)}
});
router.post('/', optionalAuth, async (req,res,next)=>{
 try {
  const {jobId,name,email,resumeUrl,message} = req.body;
  if (!jobId || !/^[a-f0-9]{24}$/i.test(jobId)) return res.status(400).json({message:'Select a valid role.'});
  const job = await Career.findOne({_id:jobId,isOpen:true});
  if (!job) return res.status(404).json({message:'This role is no longer open.'});
  if (typeof resumeUrl !== 'string' || !/^https?:\/\//i.test(resumeUrl)) return res.status(400).json({message:'Enter a full resume link.'});
  await Application.create({job:job._id,name,email,resumeUrl,message,user:req.accountType==='user'?req.user._id:undefined});
  return res.status(201).json({success:true,message:'Application received.'});
 } catch(err){next(err)}
});
module.exports = router;

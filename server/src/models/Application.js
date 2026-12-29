const mongoose = require('mongoose');
const schema = new mongoose.Schema({
 job: {type:mongoose.Schema.Types.ObjectId,ref:'Career',required:true},
 user: {type:mongoose.Schema.Types.ObjectId,ref:'User'},
 name: {type:String,required:true,trim:true,maxlength:250},
 email: {type:String,required:true,trim:true,lowercase:true,maxlength:250,match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},
 resumeUrl: {type:String,required:true,maxlength:2000},
 message: {type:String,default:'',maxlength:5000},
 status: {type:String,enum:['new','reviewing','closed'],default:'new'}
},{timestamps:true});
module.exports = mongoose.model('Application',schema);

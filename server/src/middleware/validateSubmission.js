const rules = {
 contacts:{name:[1,250],email:[1,250],subject:[1,250],message:[1,5000],phone:[0,250]},
 inquiries:{name:[1,250],email:[1,250],service:[1,250],details:[1,5000],company:[0,250],budget:[0,250],timeline:[0,250]}
};
module.exports = function validateSubmission(kind){
 return (req,res,next)=>{
  const result={};
  for(const [field,[min,max]] of Object.entries(rules[kind])){
   const value=req.body?.[field] ?? '';
   if(typeof value!=='string' || value.trim().length<min || value.trim().length>max)
    return res.status(400).json({message:'Please check the '+field+' field.'});
   result[field]=value.trim();
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) return res.status(400).json({message:'Enter a valid email address.'});
  req.body=result;
  next();
 };
};

import {useSearchParams} from 'react-router-dom';
export function useDirectoryFilters(){
 const [params,setParams]=useSearchParams();
 function update(key,value){
  const next=new URLSearchParams(params);
  if(value)next.set(key,value);else next.delete(key);
  setParams(next,{replace:true});
 }
 function clear(){
  const next=new URLSearchParams(params);
  next.delete('q');next.delete('category');next.delete('topic');
  setParams(next,{replace:true});
 }
 return {query:params.get('q')||'',category:params.get('category')||'',topic:params.get('topic')||'',update,clear};
}

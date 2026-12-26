import {useEffect,useState} from 'react';
import {request} from './businessApi';
export function useCollection(path){
 const [state,setState]=useState(null);
 useEffect(()=>{
  let active=true;
  request(path).then(items=>{if(active)setState({path,items:Array.isArray(items)?items:[],loading:false,error:''})})
   .catch(()=>{if(active)setState({path,items:[],loading:false,error:'Content is temporarily unavailable.'})});
  return ()=>{active=false};
 },[path]);
 return state?.path===path?state:{items:[],loading:true,error:''};
}

import {useEffect,useState,useCallback} from 'react';
import {request} from './businessApi';
export function useCollection(path){
 const [state,setState]=useState(null);
 const [revision,setRevision]=useState(0);
 const retry=useCallback(()=>setRevision(n=>n+1),[]);
 useEffect(()=>{
  let active=true;
  request(path).then(items=>{if(active)setState({path,revision,items:Array.isArray(items)?items:[],loading:false,error:''})})
   .catch(()=>{if(active)setState({path,revision,items:[],loading:false,error:'Content is temporarily unavailable.'})});
  return ()=>{active=false};
 },[path,revision]);
 return {...(state?.path===path&&state.revision===revision?state:{items:[],loading:true,error:''}),retry};
}

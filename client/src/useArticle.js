import {useEffect,useState} from 'react';
import {request} from './businessApi';

export function useArticle(slug) {
 const [state,setState]=useState(null);
 useEffect(()=>{
  let active=true;
  request('/articles/'+encodeURIComponent(slug)).then(article=>{
   if(active)setState({slug,article,loading:false,error:''});
  }).catch(()=>{
   if(active)setState({slug,article:null,loading:false,error:'This article could not be loaded.'});
  });
  return ()=>{active=false};
 },[slug]);
 return state?.slug===slug?state:{article:null,loading:true,error:''};
}
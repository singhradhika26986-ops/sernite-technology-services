import React,{createContext,useContext,useEffect,useState} from 'react';
import {Navigate,useLocation} from 'react-router-dom';
import {request,session} from './businessApi';

const Auth=createContext(null);
export const useAuth=()=>useContext(Auth);

export function AuthProvider({children}){
 const [state,setState]=useState({account:null,loading:!!session.get(),error:''});
 function restore(){
  if(!session.get())return setState({account:null,loading:false,error:''});
  setState({account:null,loading:true,error:''});
  request('/auth/me').then(({profile,accountType})=>setState({account:{...profile,accountType},loading:false,error:''}))
   .catch(()=>setState({account:null,loading:false,error:session.get()?'Could not reach the server.':''}));
 }
 useEffect(()=>{
  restore();
  const expired=()=>setState({account:null,loading:false,error:''});
  window.addEventListener('session-expired',expired);
  return ()=>window.removeEventListener('session-expired',expired);
 },[]);
 function login(data){
  session.set(data.token);
  setState({account:{...(data.user||data.admin),accountType:data.admin?'admin':'user'},loading:false,error:''});
 }
 function logout(){session.clear();setState({account:null,loading:false,error:''})}
 return <Auth.Provider value={{...state,login,logout,restore}}>{children}</Auth.Provider>;
}

export function RequireRole({type,children}){
 const {account,loading,error,restore}=useAuth();const {pathname}=useLocation();
 if(loading)return <p className="wrap section">Checking your session…</p>;
 if(error)return <div className="wrap section"><p className="notice error">{error}</p><button className="outline" onClick={restore}>Try again</button></div>;
 if(!account)return <Navigate to="/login" replace state={{from:pathname}}/>;
 if(account.accountType!==type)return <Navigate to={account.accountType==='admin'?'/admin':'/dashboard'} replace/>;
 return children;
}

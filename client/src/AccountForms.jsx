import React,{useState} from 'react';
import {Link,Navigate,useLocation} from 'react-router-dom';
import {Heading,Section} from './Layout';
import {submit} from './businessApi';
import {useAuth} from './auth';

function AccountForm({register}){
 const {account,login}=useAuth();const {state}=useLocation();
 const [admin,setAdmin]=useState(!!state?.from?.startsWith('/admin'));
 const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 if(account){
  const home=account.accountType==='admin'?'/admin':'/dashboard';
  return <Navigate to={state?.from?.startsWith(home)?state.from:home} replace/>;
 }
 async function send(e){
  e.preventDefault();const values=Object.fromEntries(new FormData(e.currentTarget));
  if(register&&values.password!==values.confirm)return setError('Passwords do not match.');
  delete values.confirm;setBusy(true);setError('');
  try{login(await submit(register?'/auth/register':admin?'/auth/admin/login':'/auth/login',values))}
  catch(err){setError(err.message);setBusy(false)}
 }
 return <><Heading eyebrow="Account" title={register?'User registration':'User login'}>{register?'Create an account to follow your quote requests.':'Sign in to your Sernite account.'}</Heading>
 <Section title={register?'Create account':admin?'Administrator sign in':'Sign in'}><form className="form" onSubmit={send}>
  {register&&<label>Your name<input name="name" required maxLength={100} autoComplete="name"/></label>}
  <label>Email address<input name="email" type="email" required maxLength={250} autoComplete="email"/></label>
  <label>Password{register&&' (at least 8 characters, with a letter and a number)'}<input name="password" type="password" required minLength={register?8:undefined} maxLength={72} autoComplete={register?'new-password':'current-password'}/></label>
  {register&&<label>Confirm password<input name="confirm" type="password" required autoComplete="new-password"/></label>}
  <button className="button" disabled={busy}>{busy?'Please wait…':register?'Create account':'Sign in'}</button>
  {error&&<p role="alert" className="notice error">{error}</p>}
  {register?<Link className="text-link" to="/login">Already have an account? Sign in</Link>:<>
   <button type="button" className="outline" onClick={()=>{setAdmin(!admin);setError('')}}>{admin?'Use a user account':'Sign in as administrator'}</button>
   <Link className="text-link" to="/register">Create a user account</Link></>}
 </form></Section></>;
}
export const Login=()=><AccountForm key="login"/>;
export const Register=()=><AccountForm key="register" register/>;

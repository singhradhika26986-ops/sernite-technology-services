import React from 'react';
export default function ContentNotice({message,retry}){
 return <div className="notice content-notice" role="status"><p>{message}</p>
  {retry&&<button type="button" className="outline" onClick={retry}>Try again</button>}
 </div>;
}

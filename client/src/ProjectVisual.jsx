import React from 'react';

export default function ProjectVisual({variant=0, label='Project preview'}) {
 const kind=variant%3;
 return <div className={'project-visual visual-'+kind} role="img" aria-label={label+' illustration'}>
 <svg viewBox="0 0 360 190" aria-hidden="true" focusable="false">
 <defs><linearGradient id={'screen-'+kind} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#e7e8ff"/></linearGradient></defs>
 {kind===2?<g transform="translate(137 12)">
 <rect width="86" height="166" rx="16" fill="#26315c"/><rect x="5" y="5" width="76" height="156" rx="12" fill="url(#screen-2)"/>
 <rect x="29" y="8" width="28" height="5" rx="2.5" fill="#26315c"/>
 <rect x="13" y="27" width="46" height="5" rx="2" fill="#6660be"/>
 <rect x="13" y="41" width="60" height="48" rx="7" fill="#786aee"/>
 <path d="M21 74 L36 54 49 68 59 57 68 74Z" fill="#bdb6ff"/>
 {[0,1,2].map(i=><g key={i} transform={'translate(13 '+(98+i*17)+')'}><rect width="12" height="12" rx="3" fill="#aca5f5"/><rect x="18" y="2" width="42" height="3" rx="1.5" fill="#777ba4"/><rect x="18" y="7" width="30" height="2" rx="1" fill="#b5b8d3"/></g>)}
 </g>:<g transform="translate(40 23)">
 <rect x="3" y="5" width="277" height="145" rx="10" fill="#292957" opacity=".22"/>
 <rect width="277" height="145" rx="10" fill="url(#screen-0)"/>
 <path d="M10 0h257q10 0 10 10v10H0V10Q0 0 10 0" fill="#363765"/>
 {[0,1,2].map(i=><circle key={i} cx={12+i*9} cy="10" r="2.5" fill={['#b9aaff','#8a80ee','#6d67bf'][i]}/>)}
 {kind===0?<g>
 <rect x="12" y="29" width="253" height="39" rx="5" fill="#7465d7"/>
 <path d="M24 53h72m-72 7h48" stroke="#ddd9ff" strokeWidth="4" strokeLinecap="round"/>
 {[0,1,2,3].map(i=><g key={i} transform={'translate('+(12+i*64)+' 77)'}><rect width="57" height="40" rx="4" fill={['#d5ccff','#b2bdf5','#c2e5df','#f2d7e7'][i]}/><circle cx="28" cy="20" r="11" fill="#ffffff" opacity=".55"/><rect y="46" width="39" height="3" rx="1.5" fill="#9695bb"/></g>)}
 </g>:<g>
 <rect x="10" y="29" width="44" height="104" rx="4" fill="#e3dfff"/>
 {[0,1,2,3].map(i=><rect key={i} x="16" y={39+i*14} width="30" height="4" rx="2" fill="#a29bdc"/>)}
 {[0,1,2].map(i=><rect key={i} x={64+i*69} y="29" width="61" height="23" rx="4" fill="#d5d1ff"/>)}
 <rect x="64" y="60" width="199" height="72" rx="5" fill="#f0efff"/>
 <path d="M74 115l25-17 24 6 25-24 25 13 27-21 25 8 27-12" fill="none" stroke="#6a5cda" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
 </g>}
 </g>}
 </svg></div>;
}

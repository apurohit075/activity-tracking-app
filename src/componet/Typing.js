
import { useEffect } from 'react';
import Typewriter from 'typewriter-effect/dist/core';

export const Typing=()=>{
    useEffect(()=>{
        
new Typewriter('#typewriter', {
  strings: ['Activity', 'Trecker'],
  autoStart: true,
  loop:true,
});

    },[])
    return(
        <div id='typewriter' ></div>
    )

}
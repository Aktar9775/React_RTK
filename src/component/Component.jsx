import React ,{memo} from 'react'

function Component({number}) {


  let square = 0;
  
  square = number * number;
  

  console.log(number +" Squere is " + square);
  return <h3>Answer = {square}</h3>;
  
}

export default  memo(Component)

import {useState} from 'react';
function Square({value,onSquareClick }){
    let style;
    let bg;

  if (value === 'X') {
    style = { color: 'blue' , background: 'red'};
    

  } 
    
    return(
        <button className="square" style={style} onClick={onSquareClick }>{value}</button>
    );
}
export default Square;

import { useState } from "react";
import Square from "./Square";
import "./gamecss.css";
import Calculate from './Calculate';

function Board(){
    const [xIsNext,setXIsNext]=useState(true);
    const [squares,setSquares]=useState(Array(9).fill(null));

    function handleClick(i) {
        if(squares[i]|| Calculate(squares)){
            return;
        }
        if(squares[i]==='X'){
            <>
            <style color="red"></style>
            </>
        }
    
    const nextSquares=squares.slice();
    if(xIsNext){
    nextSquares[i]='X';
     <style color= " #fff"></style>
    }
    else{
    nextSquares[i]='O';
   }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);

    }


    const winner = Calculate(squares);
    var status;
    if(winner){
       status='winner: ' + winner;
    }
    else{
        status ='Next Palyer: ' + (xIsNext ? 'X' : 'O');
    }
    return (
        <>
        <div className="status">{<h1>{status}</h1>}</div>
         <div>
        <div className="board-row">
           <Square value={squares[0]} onSquareClick={()=>handleClick(0)} />
        <Square value={squares[1]} onSquareClick={()=>handleClick(1)} />
        <Square value={squares[2]} onSquareClick={()=>handleClick(2)} />
        </div>
        <div className="board-row">
          < Square value={squares[3]} onSquareClick={()=>handleClick(3)} />
        <Square value={squares[4]} onSquareClick={()=>handleClick(4)} />
        <Square value={squares[5]} onSquareClick={()=>handleClick(5)} />
        </div>
        <div className="board-row">
           <Square value={squares[6]} onSquareClick={()=>handleClick(6)} />
        <Square value={squares[7]} onSquareClick={()=>handleClick(7)} />
        <Square value={squares[8]} onSquareClick={()=>handleClick(8)} />
        </div> 
        </div>       
        </>
    );
}
export default Board;

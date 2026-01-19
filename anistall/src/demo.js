import React, { Component } from "react";
import { ReactDOM } from "react-dom/client";

function Student(props){
  return <li>{props.name} + {props.id}</li>;
}

function App(props){
  const datas=[
    {id:1,name:'ajay'},
    {id:2, name:'hari'},
    {id:3,name:'bala'}
  ];
  return(
    <div>
            <button onclick={()=>{} }></button>
      <ol>
           {
           datas.map(
             (data)=>{
             return <Student  id={data.id}  name={data.name}/> 
             }
           )
           }
      </ol>
    </div>

  );
}

export default App;
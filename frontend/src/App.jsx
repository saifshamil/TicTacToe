import { useEffect, useState } from 'react'

const App = () => {
  const [board,setBoard] = useState(Array(9).fill(""));
  const [turn,setTurn] = useState("X")

  function Play(index){
    if(board[index] || winner()) return;
    let newBoard = [...board];
    newBoard[index]=turn
    setBoard(newBoard)
    setTurn(turn==="X"?"O":"X")
  }

  function winner(){
      let lines = [
        [0,1,2],[3,4,5],
        [3,4,5],[6,7,8],
        [0,3,6],[1,4,7],
        [2,5,8],[0,4,8],
        [2,4,6]
      ];
      for(let [a,b,c] of lines){
        if(board[a] && board[a]===board[b] && board[a]===board[c]){
          return board[a]
        }
      }
      return null
    }
    
    
    let result = winner()
    useEffect(()=>{
      if(result){
        let voice = new SpeechSynthesisUtterance(
          `Congratulation! Player ${result} wins`
        );
        voice.lang = 'en-US';
        speechSynthesis.speak(voice)
      }
      
    },[board])
  return (
   <>
  <div style={{textAlign:"center"}}>
    <h1>Tic Tac Toe</h1>
    <h2>
      {result?`Winner ${result}`:board.every(Boolean)?"Match Draw!":`Turn ${turn}`}
    </h2>
    <div style={{display:"grid", gridTemplateColumns:"repeat(3,80px", justifyContent:"center", gap:"10px"}}>
      {
        board.map((value,index)=>(
          <button
            key={index}
            onClick={()=>Play(index)}
            style={{
              width:"80px",
              height:"80px",
              fontSize:"30px",
              cursor:"pointer"
            }}
          >
            {value}
          </button>
        ))
      }
    </div>

    <br />
    <button onClick={()=>{setBoard(Array(9).fill("")); setTurn("X")}}>Reset Game</button>

  </div>
   
   </>
  )
}

export default App
import React, {useState} from 'react'

export default function Textform(props) {
    const uppercase=()=>{
        let newText=text.toUpperCase();
        setText(newText); 
        
        
    }
    const lowercase=()=>{
        let newText=text.toLowerCase();
        setText(newText);
    }
    const increaseSpaces=()=>{
        if(spacesIncreased) {
            let newText=text.split(/[ ]+/).join(" ");
            setText(newText);
            setSpacesIncreased(false);
        } else {
            let newText=text.split(/[ ]+/).join("                ");
            setText(newText);
            setSpacesIncreased(true);
        }
    }
    const bold=()=>{
        let textArea=document.getElementById("TEXTBOX");
        if(textArea.style.fontWeight === 'bold') {
            textArea.style.fontWeight = 'normal';
        } else {
            textArea.style.fontWeight = 'bold';
        }
    }
    const [text, setText] = useState('');
    const [spacesIncreased, setSpacesIncreased] = useState(false);
  return (
    <div>
<h1>{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" placeholder="Enter text here" value={text} onChange={(e) => setText(e.target.value)} id="TEXTBOX" rows="8"></textarea>
</div>
<button className='Primary' onClick={uppercase}>Convert to Uppercase</button>
<button className='Primary' onClick={lowercase}>Convert to lowercase</button>
<button className='Primary' onClick={increaseSpaces}>increase spaces</button>
<button className='Primary' onClick={bold}>bold</button>
    </div>

  );
  

}

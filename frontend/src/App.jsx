import { useState, useEffect} from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Prism from "prismjs"
import Editor from 'react-simple-code-editor'
import axios from 'axios'
import Markdown from 'react-markdown'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(`function add(a, b) {
  return a + b;
}`)

const [review, setreview] = useState('')
  
  useEffect(() => {
    Prism.highlightAll()
  
  })

  async function reviewCode(){
    console.log(code);
    const res = await axios.post(
  "http://localhost:3000/ai/get-review",
  JSON.stringify({ code }),
  {
    headers: {
      "Content-Type": "application/json"
    }
  }
);

    setreview(res.data);
  }
  

  return (
    <>
     <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => Prism.highlight(code, Prism.languages.javascript, 'javascript')}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
          onClick={reviewCode}
           className="review">Review</div>
        </div>
        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
     </main>
    </>
  )
}



export default App

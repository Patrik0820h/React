import { useState } from "react"

export default function TextInput() {
    const [textInputValue, setTextInputValue] = useState('Nagy ')
    console.log("Current input value", textInputValue)
    return (
        <section>
            <h2>Szövegbevitel</h2>
            <label htmlFor="textInput">TextInput:</label>
            <input 
            id="textInput" 
            type="text" 
            placeholder="Enter text here..."
            value={textInputValue}
            onChange={(e) => setTextInputValue(e.target.value)}
            />
        </section>
    )
}
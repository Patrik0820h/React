import { useState } from "react"

export default function TextInput() {
    const [kedvenc, setKedvenc] = useState([])

    const handleKedvencChange = (e) => {
        const { value, checked } = e.target

        setKedvenc((prev) => {
            if (checked) {
                return [...prev, value]
            } else {
                return prev.filter(item => item !== value)
            }
        })
    }
    
    return (
        <section>
            <h2>Jelölőnéhyzet (checkbox)</h2>
            <p>Kedvenc gyümölcs kiválasztása:</p>
            {
                ["Alma", "Banán", "Cseresznye", "Málna", "Szilva"].map((gyumolcs) => {
                    return (
                        <label key={gyumolcs}>
                        <input type="checkbox" id="checkbox" value={gyumolcs} checked={kedvenc.includes(gyumolcs)} onChange={handleKedvencChange}/>
                        {gyumolcs}
                        </label>
                    )
                })                
            }
        </section>
    )
}
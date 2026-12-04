import { useState } from "react";

export default function NewGift({onAddGift}) {

    const [childName, setChildName] = useState('')
    const [giftName, setGiftName] = useState('')
    const [category, setCategory] = useState('')
    const [isGood, setIsGood] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        const newGift = {
            childName,
            giftName,
            category,
            isGood
        }

        onAddGift(newGift)

        setChildName('')
        setGiftName('')
        setCategory('')
        setIsGood(false)
    } 

    return (
        <section className="new-gift">
            <h2>Új kívánság hozzáadása</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Gyermek neve: [pl. Kiss Anna]" value={childName} onChange={(e) => setChildName(e.target.value)} required/>

                <input type="text" placeholder="Kívánt ajándék: [pl. LEGO készlet]" value={giftName} onChange={(e) => setGiftName(e.target.value)} required/>

                <input type="text" placeholder="Kategória: [Játék v]" value={category} onChange={(e) => setCategory(e.target.value)} required/>

                <div className="checkbox-container">
                    <input type="checkbox" id="jogyerek" checked={isGood} onChange={(e) => setIsGood(e.target.checked)}/>
                    <label htmlFor="jogyerek">Jó gyerek volt idén</label>
                </div>

                <button type="submit">+ Hozzáadás a listához</button>
            </form>
        </section>
    );
}

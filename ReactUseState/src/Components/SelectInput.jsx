import { useState } from "react"

export default function TextInput() {
    const [kivalasztottVaros, setVaros] = useState()
    const varosok = ["Budapest", "Debrecen", "Szeged", "Pécs", "Miskolc"]

    return (
        <section>
            <h2>Legördülő menü</h2>
            <label htmlFor="varosok">Válassz várost:</label>
            <select id="varosok" value={kivalasztottVaros} onChange={(e) => setVaros(e.target.value)}>
                <option value="">Válasszon...</option>
                {varosok.map(varos => {
                    return (
                        <option key={varos} value={varos}>{varos}</option>
                    )
                })}
            </select>
        </section>
    )
}
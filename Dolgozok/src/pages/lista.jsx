import { useState, useEffect } from 'react';

const BASE_URL = "http://localhost:3000/dolgozok/"


export default function Lista() {
    const [Dolgozok, setDolgozok] = useState([])
    
    useEffect(() => {
        try {
            const fetchDolgozok = async () => {
                const response = await fetch(BASE_URL).then((response) => response.json()).catch((error) => console.error(error))
                setDolgozok(response)
            }
            fetchDolgozok()
        } catch(error) {
            console.error(error)
        }
    }, [])

    return (
        <div class="table-responsive">
            <table class="table table-hover table-striped mb-0" id="employeeTable">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Név</th>
                        <th>Email</th>
                        <th>Telefon</th>
                        <th>Postai cím</th>
                        <th>Beosztás</th>
                        <th>Részleg</th>
                        <th class="text-end">Fizetés (Ft)</th>
                        <th class="text-center">Aktív</th>
                        <th class="text-center">Módosítás</th>
                        <th class="text-center">Törlés</th>
                    </tr>
                </thead>
                <tbody id="tableBody">
                    {Dolgozok.map((dolgozo, index) => {
                        <tr key={dolgozo.id}>
                            <td>{index+1}</td>
                            <td>{dolgozo.nev}</td>
                            <td>{dolgozo.email}</td>
                            <td>{dolgozo.telefon}</td>
                            <td>{dolgozo.postai_cim}</td>
                            <td>{dolgozo.beosztas}</td>
                            <td>{dolgozo.reszleg}</td>
                            <td>{dolgozo.fizetes} Fty</td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}
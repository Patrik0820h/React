import { useState, useEffect } from "react";
import Timer from "./Components/Header";
import NewGift from "./Components/NewGift";
import GiftList from "./Components/GiftList";
import "./App.css";

export default function App() {
    const [gifts, setGifts] = useState(() => {
        const savedGifts = localStorage.getItem("gifts");

        return savedGifts
            ? JSON.parse(savedGifts)
            : [
                {
                    id: 1,
                    childName: "Kiss Anna",
                    giftName: "LEGO Téli falu készlet",
                    category: "Játék",
                    isGood: true,
                    isPacked: true,
                },
                {
                    id: 2,
                    childName: "Nagy Bence",
                    giftName: "Harry Potter díszkiadás",
                    category: "Könyv",
                    isGood: true,
                    isPacked: false,
                },
            ];
    });

    useEffect(() => {localStorage.setItem("gifts", JSON.stringify(gifts));}, [gifts]);

    const handleAddGift = (newGift) => {
        setGifts((prev) => [...prev, {...newGift, id: Date.now(), isPacked: false,},]);
    };

    const handleTogglePacked = (id) => {
        setGifts((prev) => prev.map((gift) => gift.id === id ? { ...gift, isPacked: !gift.isPacked } : gift));
    };

    const handleDeleteGift = (id) => {
        setGifts((prev) => prev.filter((gift) => gift.id !== id));
    };

    const packedCount = gifts.filter((gift) => gift.isPacked).length;

    const remainingCount = gifts.length - packedCount;

    const percent = gifts.length === 0 ? 0 : Math.round((packedCount / gifts.length) * 100);

    useEffect(() => {
        if (remainingCount === 0) {
            document.title = "Minden ajándék kész!";
        } else {
            document.title = `Mikulás lista (${remainingCount} hátra)`;
        }
    }, [remainingCount]);

    return (
        <div className="app-container">
            <Timer />

            <main className="main-layout">
                <div className="left-column">
                    <NewGift onAddGift={handleAddGift} />

                    <section className="stats-card">
                        <h3>Műhely Statisztika</h3>

                        <p className="stats-summary">
                            Összes kívánság: {gifts.length} db |
                            Becsomagolva: {packedCount} db
                        </p>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${percent}%` }}
                            >
                                {percent}% kész
                            </div>
                        </div>
                    </section>
                </div>

                <div className="right-column">
                    <GiftList
                        gifts={gifts}
                        onTogglePacked={handleTogglePacked}
                        onDeleteGift={handleDeleteGift}
                    />
                </div>
            </main>
        </div>
    );
}

import { useState } from "react";

export default function GiftList({ gifts, onTogglePacked, onDeleteGift }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");

    const filteredGifts = gifts.filter((gift) => {
        const matchesName = gift.childName
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        if (filter === "packed") return matchesName && gift.isPacked;
        if (filter === "waiting") return matchesName && !gift.isPacked;
        return matchesName;
    });

    return (
        <section className="gift-list-container">
            <div className="filter-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Keresés névre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="filter-buttons">
                    <button
                        type="button"
                        className={`filter-btn ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        Összes
                    </button>
                    <button
                        type="button"
                        className={`filter-btn ${filter === "packed" ? "active" : ""}`}
                        onClick={() => setFilter("packed")}
                    >
                        Becsomagolva
                    </button>
                    <button
                        type="button"
                        className={`filter-btn ${filter === "waiting" ? "active" : ""}`}
                        onClick={() => setFilter("waiting")}
                    >
                        Várakozik
                    </button>
                </div>
            </div>

            {filteredGifts.length === 0 ? (
                <p className="empty-message">Nincs a keresésnek megfelelő kívánság!</p>
            ) : (
                <div className="gift-cards">
                    {filteredGifts.map((gift) => (
                        <div className="gift-card" key={gift.id}>
                            <div className="gift-info">
                                <h3 className="child-name">{gift.childName}</h3>
                                <p className="gift-details">
                                    {gift.giftName} ({gift.category})
                                </p>
                                <span className={`badge ${gift.isGood ? "good-badge" : "bad-badge"}`}>
                                    {gift.isGood ? "Jó gyerek" : "Virgácsot kap"}
                                </span>
                            </div>

                            <div className="gift-actions">
                                <button
                                    type="button"
                                    className={`status-btn ${gift.isPacked ? "packed" : "waiting"}`}
                                    onClick={() => onTogglePacked(gift.id)}
                                >
                                    {gift.isPacked ? "Becsomagolva" : "Csomagolásra vár"}
                                </button>

                                <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={() => onDeleteGift(gift.id)}
                                    title="Törlés"
                                >
                                    X
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
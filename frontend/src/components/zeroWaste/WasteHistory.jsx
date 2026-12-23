
import { useState } from "react";

import {
    History,
    CircleCheck,
    Trash2,
    Search,
    RotateCcw
} from "lucide-react";

import {
    filterWasteHistory,
    formatWasteDate
} from "../../utils/wasteUtils";

const defaultFilters = {

    search: "",
    outcome: "all",
    sort: "newest"

};

function WasteHistory({ history }) {

    const [filters, setFilters] = useState(
        defaultFilters
    );

    const filteredHistory = filterWasteHistory(
        history,
        filters
    );

    const handleChange = (name, value) => {

        setFilters((previous) => ({

            ...previous,

            [name]: value

        }));

    };

    return (

        <section className="zw-panel">

            <div className="zw-panel-header">

                <div>

                    <h2>İşlem Geçmişi</h2>

                    <p>
                        Tükettiğin ve israf olarak
                        kaydettiğin ürünleri incele.
                    </p>

                </div>

                <span className="zw-history-count">

                    {history.length} işlem

                </span>

            </div>

            <div className="zw-history-filters">

                <div className="zw-search">

                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Ürün ara..."
                        aria-label="İşlem geçmişinde ürün ara"
                        value={filters.search}
                        onChange={(event) =>
                            handleChange(
                                "search",
                                event.target.value
                            )
                        }
                    />

                </div>

                <select
                    aria-label="İşlem durumu"
                    value={filters.outcome}
                    onChange={(event) =>
                        handleChange(
                            "outcome",
                            event.target.value
                        )
                    }
                >

                    <option value="all">
                        Tüm İşlemler
                    </option>

                    <option value="consumed">
                        Tüketilen
                    </option>

                    <option value="wasted">
                        İsraf Edilen
                    </option>

                </select>

                <select
                    aria-label="İşlem sıralaması"
                    value={filters.sort}
                    onChange={(event) =>
                        handleChange(
                            "sort",
                            event.target.value
                        )
                    }
                >

                    <option value="newest">
                        En Yeni
                    </option>

                    <option value="oldest">
                        En Eski
                    </option>

                </select>

                <button
                    type="button"
                    className="zw-button zw-secondary-button"
                    onClick={() =>
                        setFilters(defaultFilters)
                    }
                >

                    <RotateCcw size={16} />
                    Temizle

                </button>

            </div>

            {filteredHistory.length === 0 ? (

                <div className="zw-empty">

                    <History size={43} />

                    <h3>

                        {history.length === 0

                            ? "Henüz işlem geçmişin yok"

                            : "İşlem bulunamadı"

                        }

                    </h3>

                    <p>

                        {history.length === 0

                            ? "Ürünlerini değerlendirdikçe işlemlerin burada görüntülenecek."

                            : "Arama veya filtreleme kriterlerini değiştirmeyi dene."

                        }

                    </p>

                </div>

            ) : (

                <div className="zw-history-list">

                    {filteredHistory.map((record) => {

                        const isConsumed =
                            record.outcome === "consumed";

                        return (

                            <article
                                className="zw-history-item"
                                key={record.id}
                            >

                                <div
                                    className={
                                        `zw-history-icon ${record.outcome}`
                                    }
                                >

                                    {isConsumed

                                        ? <CircleCheck size={24} />

                                        : <Trash2 size={24} />

                                    }

                                </div>

                                <div className="zw-history-info">

                                    <h3>{record.name}</h3>

                                    <p>
                                        {record.quantity}
                                        {" "}
                                        {record.unit}
                                        {" · "}
                                        {record.category}
                                    </p>

                                    {record.reason && (

                                        <small>
                                            Neden: {record.reason}
                                        </small>

                                    )}

                                </div>

                                <span className="zw-history-date">

                                    {formatWasteDate(
                                        record.recordedAt
                                    )}

                                </span>

                                <span
                                    className={
                                        `zw-history-badge ${record.outcome}`
                                    }
                                >

                                    {isConsumed

                                        ? "Tüketildi"

                                        : "İsraf Edildi"

                                    }

                                </span>

                            </article>

                        );

                    })}

                </div>

            )}

        </section>

    );

}

export default WasteHistory;

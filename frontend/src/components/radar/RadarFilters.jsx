
import {
    Search,
    SlidersHorizontal,
    RotateCcw
} from "lucide-react";

function RadarFilters({ filters, onFilterChange }) {

    const statusOptions = [
        { value: "all", label: "Tümü" },
        { value: "expired", label: "Süresi Geçmiş" },
        { value: "urgent", label: "Acil Tüketilmeli" },
        { value: "warning", label: "SKT Yaklaşıyor" },
        { value: "fresh", label: "Taze Ürünler" }
    ];

    const handleChange = (name, value) => {

        onFilterChange({
            ...filters,
            [name]: value
        });

    };

    const handleReset = () => {

        onFilterChange({
            search: "",
            status: "all",
            sort: "expiry-asc"
        });

    };

    return (
        <section className="radar-filters">

            <div className="radar-filter-top">

                <div className="radar-search">

                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Ürün ara..."
                        aria-label="Ürün ara"
                        value={filters.search}
                        onChange={(event) =>
                            handleChange(
                                "search",
                                event.target.value
                            )
                        }
                    />

                </div>

                <div className="radar-sort">

                    <SlidersHorizontal size={18} />

                    <select
                        aria-label="Ürünleri sırala"
                        value={filters.sort}
                        onChange={(event) =>
                            handleChange(
                                "sort",
                                event.target.value
                            )
                        }
                    >

                        <option value="expiry-asc">
                            SKT: En yakın
                        </option>

                        <option value="expiry-desc">
                            SKT: En uzak
                        </option>

                        <option value="name-asc">
                            Ürün adı: A–Z
                        </option>

                        <option value="name-desc">
                            Ürün adı: Z–A
                        </option>

                    </select>

                </div>

                <button
                    type="button"
                    className="radar-reset-button"
                    onClick={handleReset}
                >

                    <RotateCcw size={17} />

                    Temizle

                </button>

            </div>

            <div className="radar-status-filters">

                {statusOptions.map((option) => (

                    <button
                        type="button"
                        key={option.value}
                        aria-pressed={
                            filters.status === option.value
                        }
                        className={`radar-filter-button ${option.value} ${filters.status === option.value
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            handleChange(
                                "status",
                                option.value
                            )
                        }
                    >

                        {option.label}

                    </button>

                ))}

            </div>

        </section>
    );
}

export default RadarFilters;

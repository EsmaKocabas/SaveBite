
import {
    Search,
    SlidersHorizontal,
    RotateCcw
} from "lucide-react";

function RecipeFilters({
    filters,
    categories,
    onFilterChange,
    onReset
}) {

    const filterOptions = [
        { value: "all", label: "Tümü" },
        {
            value: "can-cook",
            label: "Hazırlayabileceklerim"
        },
        {
            value: "zero-waste",
            label: "İsraf Önleyici"
        },
        {
            value: "quick",
            label: "Hızlı Tarifler"
        }
    ];

    const handleChange = (name, value) => {

        onFilterChange({
            ...filters,
            [name]: value
        });

    };

    return (
        <section className="recipe-filters">

            <div className="recipe-filter-top">

                <div className="recipe-search">
                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Tarif veya malzeme ara..."
                        aria-label="Tarif veya malzeme ara"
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
                    className="recipe-select"
                    aria-label="Tarif kategorisi"
                    value={filters.category}
                    onChange={(event) =>
                        handleChange(
                            "category",
                            event.target.value
                        )
                    }
                >
                    <option value="all">
                        Tüm Kategoriler
                    </option>

                    {categories.map((category) => (
                        <option
                            key={category}
                            value={category}
                        >
                            {category}
                        </option>
                    ))}
                </select>

                <div className="recipe-sort">
                    <SlidersHorizontal size={18} />

                    <select
                        aria-label="Tarifleri sırala"
                        value={filters.sort}
                        onChange={(event) =>
                            handleChange(
                                "sort",
                                event.target.value
                            )
                        }
                    >
                        <option value="match-desc">
                            En Uyumlu
                        </option>

                        <option value="priority">
                            SKT Öncelikli
                        </option>

                        <option value="duration-asc">
                            En Kısa Süre
                        </option>

                        <option value="duration-desc">
                            En Uzun Süre
                        </option>

                        <option value="name-asc">
                            Tarif Adı: A–Z
                        </option>
                    </select>
                </div>

                <button
                    type="button"
                    className="recipe-reset-button"
                    onClick={onReset}
                >
                    <RotateCcw size={17} />
                    Temizle
                </button>

            </div>

            <div className="recipe-filter-tabs">

                {filterOptions.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={
                            filters.type === option.value
                        }
                        className={
                            `recipe-filter-tab ${filters.type === option.value
                                ? "active"
                                : ""
                            }`
                        }
                        onClick={() =>
                            handleChange(
                                "type",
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

export default RecipeFilters;

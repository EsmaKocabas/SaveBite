
import {
    Search,
    ChevronDown,
    SlidersHorizontal,
    RotateCcw
} from "lucide-react";

function PantryFilters({
    filters,
    onFilterChange,
    onResetFilters
}) {
    return (
        <section className="pantry-filters">

            <div className="pantry-search">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Ürün ara..."
                    aria-label="Ürün ara"
                    value={filters.search}
                    onChange={(e) =>
                        onFilterChange("search", e.target.value)
                    }
                />
            </div>

            <div className="pantry-filter-select">
                <select
                    aria-label="Kategori"
                    value={filters.category}
                    onChange={(e) =>
                        onFilterChange("category", e.target.value)
                    }
                >
                    <option value="all">Tüm Kategoriler</option>
                    <option value="Sebze">Sebze</option>
                    <option value="Meyve">Meyve</option>
                    <option value="Süt Ürünleri">Süt Ürünleri</option>
                    <option value="Et ve Balık">Et ve Balık</option>
                    <option value="Bakliyat">Bakliyat</option>
                    <option value="Tahıl">Tahıl</option>
                    <option value="İçecek">İçecek</option>
                    <option value="Diğer">Diğer</option>
                </select>

                <ChevronDown size={17} />
            </div>

            <div className="pantry-filter-select">
                <select
                    aria-label="Ürün durumu"
                    value={filters.status}
                    onChange={(e) =>
                        onFilterChange("status", e.target.value)
                    }
                >
                    <option value="all">Tüm Durumlar</option>
                    <option value="urgent">Acil Tüketilmeli</option>
                    <option value="warning">SKT Yaklaşıyor</option>
                    <option value="fresh">Taze Ürünler</option>
                    <option value="expired">Süresi Geçmiş</option>
                </select>

                <ChevronDown size={17} />
            </div>

            <div className="pantry-filter-select pantry-sort">
                <SlidersHorizontal size={18} />

                <select
                    aria-label="Sıralama"
                    value={filters.sort}
                    onChange={(e) =>
                        onFilterChange("sort", e.target.value)
                    }
                >
                    <option value="expiry-asc">
                        SKT: En Yakın
                    </option>

                    <option value="expiry-desc">
                        SKT: En Uzak
                    </option>

                    <option value="name-asc">
                        Ürün Adı: A-Z
                    </option>

                    <option value="name-desc">
                        Ürün Adı: Z-A
                    </option>

                    <option value="newest">
                        En Son Eklenen
                    </option>
                </select>

                <ChevronDown size={17} />
            </div>

            <button
                type="button"
                className="pantry-reset-button"
                onClick={onResetFilters}
                title="Filtreleri temizle"
                aria-label="Filtreleri temizle"
            >
                <RotateCcw size={19} />
            </button>

        </section>
    );
}

export default PantryFilters;

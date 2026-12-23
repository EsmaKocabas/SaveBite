
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useProducts } from "../../context/ProductContext";

function PantryChart() {

    const { stats } = useProducts();

    const pantryData = [
        {
            name: "Acil Tüketilmeli",
            value: stats.urgent,
            color: "#dc2626"
        },
        {
            name: "SKT Yaklaşıyor",
            value: stats.warning,
            color: "#e9a34d"
        },
        {
            name: "Taze Ürünler",
            value: stats.fresh,
            color: "#438267"
        },
        {
            name: "Süresi Geçmiş",
            value: stats.expired,
            color: "#a8b0a9"
        }
    ];

    const total = stats.total;

    const chartData = total > 0
        ? pantryData
        : [
            {
                name: "Ürün bulunmuyor",
                value: 1,
                color: "#e5e9e2"
            }
        ];

    return (
        <section className="pantry-chart-card">
            <div className="pantry-chart-header">
                <h2>Kiler Durumu</h2>
                <p>Son tüketim tarihine göre dağılım</p>
            </div>

            <div className="pantry-chart-body">
                <div className="pantry-chart-visual">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={75}
                                outerRadius={110}
                                startAngle={90}
                                endAngle={-270}
                                stroke="none"
                            >
                                {chartData.map((item) => (
                                    <Cell
                                        key={item.name}
                                        fill={item.color}
                                    />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="pantry-chart-center">
                        <strong>{total}</strong>
                        <span>Toplam ürün</span>
                    </div>
                </div>

                <div className="pantry-chart-legend">
                    {pantryData.map((item) => (
                        <div
                            className="pantry-legend-item"
                            key={item.name}
                        >
                            <span
                                className="pantry-legend-dot"
                                style={{
                                    backgroundColor: item.color
                                }}
                            />

                            <span className="pantry-legend-name">
                                {item.name}
                            </span>

                            <strong>{item.value}</strong>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PantryChart;

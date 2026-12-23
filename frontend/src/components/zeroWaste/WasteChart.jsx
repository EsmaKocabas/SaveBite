
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip
} from "recharts";

import { ChartPie } from "lucide-react";

function WasteChart({ stats }) {

    const data = [

        {
            name: "Tüketilen",
            value: stats.consumed,
            color: "#438267"
        },

        {
            name: "İsraf Edilen",
            value: stats.wasted,
            color: "#d88d84"
        }

    ];

    return (

        <section className="zw-panel">

            <div className="zw-panel-header">

                <div>
                    <h2>Gıda Değerlendirme Performansın</h2>

                    <p>
                        Tüketilen ve israf edilen
                        ürünlerin dağılımı.
                    </p>
                </div>

            </div>

            {stats.total === 0 ? (

                <div className="zw-empty">

                    <ChartPie size={45} />

                    <h3>Henüz işlem kaydı bulunmuyor</h3>

                    <p>
                        Ürünlerini değerlendirdikçe
                        grafiğin oluşacak.
                    </p>

                </div>

            ) : (

                <div className="zw-chart-body">

                    <div className="zw-chart-visual">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <PieChart>

                                <Pie
                                    data={data}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="65%"
                                    outerRadius="90%"
                                    stroke="none"
                                >

                                    {data.map((item) => (

                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />

                                    ))}

                                </Pie>

                                <Tooltip />

                            </PieChart>

                        </ResponsiveContainer>

                        <div className="zw-chart-center">

                            <strong>
                                %{stats.recoveryRate}
                            </strong>

                            <span>Kurtarma oranı</span>

                        </div>

                    </div>

                    <div className="zw-chart-legend">

                        {data.map((item) => (

                            <div
                                className="zw-legend-item"
                                key={item.name}
                            >

                                <span
                                    className="zw-legend-dot"
                                    style={{
                                        backgroundColor: item.color
                                    }}
                                />

                                <span>{item.name}</span>

                                <strong>{item.value}</strong>

                            </div>

                        ))}

                        <div className="zw-chart-total">

                            <span>Toplam işlem</span>

                            <strong>{stats.total}</strong>

                        </div>

                    </div>

                </div>

            )}

        </section>

    );

}

export default WasteChart;


import spinach from "../assets/products/spinach.jpg";
import yogurt from "../assets/products/yogurt.jpg";
import tomato from "../assets/products/tomato.jpg";
import carrot from "../assets/products/carrot.jpg";
import broccoli from "../assets/products/broccoli.jpg";
import egg from "../assets/products/egg.jpg";
import apple from "../assets/products/apple.jpg";
import milk from "../assets/products/milk.jpg";
import chickpea from "../assets/products/chickpea.jpg";

function getDateAfterDays(days) {
    const date = new Date();

    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export const mockProducts = [
    {
        id: 1,
        name: "Ispanak",
        category: "Sebze",
        quantity: 250,
        unit: "g",
        expiryDate: getDateAfterDays(1),
        addedDate: getDateAfterDays(-3),
        image: spinach
    },
    {
        id: 2,
        name: "Süzme Yoğurt",
        category: "Süt Ürünleri",
        quantity: 400,
        unit: "g",
        expiryDate: getDateAfterDays(2),
        addedDate: getDateAfterDays(-5),
        image: yogurt
    },
    {
        id: 3,
        name: "Çeri Domates",
        category: "Sebze",
        quantity: 300,
        unit: "g",
        expiryDate: getDateAfterDays(2),
        addedDate: getDateAfterDays(-4),
        image: tomato
    },
    {
        id: 4,
        name: "Havuç",
        category: "Sebze",
        quantity: 500,
        unit: "g",
        expiryDate: getDateAfterDays(5),
        addedDate: getDateAfterDays(-2),
        image: carrot
    },
    {
        id: 5,
        name: "Brokoli",
        category: "Sebze",
        quantity: 1,
        unit: "adet",
        expiryDate: getDateAfterDays(4),
        addedDate: getDateAfterDays(-3),
        image: broccoli
    },
    {
        id: 6,
        name: "Yumurta",
        category: "Diğer",
        quantity: 6,
        unit: "adet",
        expiryDate: getDateAfterDays(14),
        addedDate: getDateAfterDays(-1),
        image: egg
    },
    {
        id: 7,
        name: "Elma",
        category: "Meyve",
        quantity: 4,
        unit: "adet",
        expiryDate: getDateAfterDays(10),
        addedDate: getDateAfterDays(-2),
        image: apple
    },
    {
        id: 8,
        name: "Süt",
        category: "Süt Ürünleri",
        quantity: 1,
        unit: "L",
        expiryDate: getDateAfterDays(-1),
        addedDate: getDateAfterDays(-7),
        image: milk
    },
    {
        id: 9,
        name: "Nohut",
        category: "Bakliyat",
        quantity: 1,
        unit: "kg",
        expiryDate: getDateAfterDays(90),
        addedDate: getDateAfterDays(-1),
        image: chickpea
    }
];


import spinachOmelette from "../assets/recipes/spinach-omelette.jpg";
import cacik from "../assets/recipes/cacik.jpg";
import mediterraneanSalad from "../assets/recipes/mediterranean-salad.jpg";

export const mockRecipes = [
    {
        id: "spinach-omelette",
        name: "Ispanaklı Omlet",
        description: "Ispanak ve yumurtayla hazırlanan besleyici bir kahvaltı.",
        category: "Kahvaltı",
        duration: 15,
        servings: 2,
        difficulty: "Kolay",
        image: spinachOmelette,
        ingredients: [
            { name: "Ispanak", amount: "150 g" },
            { name: "Yumurta", amount: "2 adet" }
        ],
        pantryStaples: ["Tuz", "Zeytinyağı"],
        instructions: [
            "Ispanakları yıka ve doğra.",
            "Tavada zeytinyağı ile ıspanakları sotele.",
            "Yumurtaları bir kapta çırp.",
            "Yumurtaları tavaya ekle.",
            "Omlet tamamen pişene kadar pişir ve servis et."
        ]
    },
    {
        id: "cacik",
        name: "Cacık",
        description: "Yoğurt ve salatalıkla hazırlanan ferahlatıcı bir tarif.",
        category: "Meze",
        duration: 10,
        servings: 2,
        difficulty: "Kolay",
        image: cacik,
        ingredients: [
            { name: "Yoğurt", amount: "250 g" },
            { name: "Salatalık", amount: "1 adet" }
        ],
        pantryStaples: ["Tuz", "Su", "Nane"],
        instructions: [
            "Salatalığı yıka ve küçük parçalar halinde doğra.",
            "Yoğurdu bir kaba al ve karıştır.",
            "Salatalığı yoğurda ekle.",
            "Su, tuz ve nane ekleyerek karıştır.",
            "Soğuk olarak servis et."
        ]
    },
    {
        id: "mediterranean-salad",
        name: "Akdeniz Salatası",
        description: "Taze sebzelerle hazırlanan hafif bir salata.",
        category: "Salata",
        duration: 15,
        servings: 2,
        difficulty: "Kolay",
        image: mediterraneanSalad,
        ingredients: [
            { name: "Domates", amount: "2 adet" },
            { name: "Salatalık", amount: "1 adet" },
            { name: "Havuç", amount: "1 adet" }
        ],
        pantryStaples: ["Zeytinyağı", "Tuz", "Limon"],
        instructions: [
            "Sebzeleri iyice yıka.",
            "Domates ve salatalığı doğra.",
            "Havucu rendele.",
            "Sebzeleri bir kapta karıştır.",
            "Zeytinyağı, limon ve tuz ekleyerek servis et."
        ]
    },
    {
        id: "broccoli-soup",
        name: "Brokoli Çorbası",
        description: "Brokoli ve sütle hazırlanan kremamsı bir çorba.",
        category: "Çorba",
        duration: 30,
        servings: 4,
        difficulty: "Orta",
        image: null,
        ingredients: [
            { name: "Brokoli", amount: "300 g" },
            { name: "Süt", amount: "200 ml" },
            { name: "Havuç", amount: "1 adet" }
        ],
        pantryStaples: ["Su", "Tuz", "Karabiber"],
        instructions: [
            "Brokoli ve havucu yıka ve doğra.",
            "Sebzeleri tencerede su ile haşla.",
            "Yumuşayan sebzeleri blenderdan geçir.",
            "Sütü ekleyerek karıştır.",
            "Baharatları ekle ve birkaç dakika daha pişir."
        ]
    },
    {
        id: "chickpea-salad",
        name: "Nohut Salatası",
        description: "Nohut ve sebzelerle hazırlanan protein açısından zengin bir salata.",
        category: "Salata",
        duration: 20,
        servings: 2,
        difficulty: "Kolay",
        image: null,
        ingredients: [
            { name: "Nohut", amount: "200 g (haşlanmış)" },
            { name: "Domates", amount: "2 adet" },
            { name: "Havuç", amount: "1 adet" }
        ],
        pantryStaples: ["Zeytinyağı", "Limon", "Tuz"],
        instructions: [
            "Haşlanmış nohutları bir kaba al.",
            "Domatesleri doğra ve havucu rendele.",
            "Sebzeleri nohutla karıştır.",
            "Zeytinyağı, limon ve tuz ekle.",
            "Karıştırarak servis et."
        ]
    },
    {
        id: "apple-yogurt",
        name: "Elmalı Yoğurt",
        description: "Elma ve yoğurtla hazırlanan pratik bir ara öğün.",
        category: "Atıştırmalık",
        duration: 5,
        servings: 1,
        difficulty: "Kolay",
        image: null,
        ingredients: [
            { name: "Elma", amount: "1 adet" },
            { name: "Yoğurt", amount: "150 g" }
        ],
        pantryStaples: ["Tarçın"],
        instructions: [
            "Elmayı yıka ve küçük parçalar halinde doğra.",
            "Yoğurdu bir kaseye al.",
            "Elma parçalarını yoğurda ekle.",
            "Tarçın ekleyerek servis et."
        ]
    }
];

import api from "./api";

import spinach from "../assets/products/spinach.jpg";
import yogurt from "../assets/products/yogurt.jpg";
import tomato from "../assets/products/tomato.jpg";
import carrot from "../assets/products/carrot.jpg";
import broccoli from "../assets/products/broccoli.jpg";
import egg from "../assets/products/egg.jpg";
import apple from "../assets/products/apple.jpg";
import milk from "../assets/products/milk.jpg";
import chickpea from "../assets/products/chickpea.jpg";

const productImages = {
    "ıspanak": spinach,
    "spinach": spinach,
    "yoğurt": yogurt,
    "süzme yoğurt": yogurt,
    "yogurt": yogurt,
    "domates": tomato,
    "çeri domates": tomato,
    "tomato": tomato,
    "cherry tomato": tomato,
    "havuç": carrot,
    "carrot": carrot,
    "brokoli": broccoli,
    "broccoli": broccoli,
    "yumurta": egg,
    "egg": egg,
    "elma": apple,
    "apple": apple,
    "süt": milk,
    "milk": milk,
    "nohut": chickpea,
    "chickpea": chickpea
};

const ingredientNames = {
    "ıspanak": "spinach",
    "yoğurt": "yogurt",
    "süzme yoğurt": "yogurt",
    "domates": "tomato",
    "çeri domates": "tomato",
    "havuç": "carrot",
    "brokoli": "broccoli",
    "yumurta": "egg",
    "elma": "apple",
    "süt": "milk",
    "nohut": "chickpea",
    "tavuk": "chicken",
    "patates": "potato",
    "soğan": "onion",
    "sarımsak": "garlic",
    "salatalık": "cucumber",
    "pirinç": "rice",
    "mercimek": "lentil",
    "tereyağı": "butter",
    "peynir": "cheese",
    "limon": "lemon",
    "muz": "banana"
};

function normalizeName(name) {
    return (name || "")
        .trim()
        .toLocaleLowerCase("tr-TR");
}

function normalizeDate(date) {
    return date ? String(date).slice(0, 10) : "";
}

function getProductImage(name, ingredientLookup) {
    return (
        productImages[normalizeName(name)] ||
        productImages[normalizeName(ingredientLookup)] ||
        null
    );
}

function normalizeProduct(product) {
    return {
        id: product.id,
        name: product.name,
        category: product.category || "Diğer",
        quantity: Number(product.quantity),
        unit: product.unit,
        expiryDate: normalizeDate(product.expiration_date),
        addedDate: normalizeDate(product.created_at),
        ingredientLookup: product.ingredient_lookup || "",
        userId: product.user_id,
        image: getProductImage(
            product.name,
            product.ingredient_lookup
        ),
        notes: ""
    };
}

function createProductPayload(product) {

    const normalizedName = normalizeName(product.name);

    return {
        name: product.name.trim(),

        ingredient_lookup:
            ingredientNames[normalizedName] ||
            normalizedName,

        category: product.category,

        quantity: Number(product.quantity),

        unit: product.unit,

        expiration_date: product.expiryDate
    };
}

// Ürünleri listele

export async function getProducts() {

    const response = await api.get("/products");

    return response.data.data.map(normalizeProduct);
}

// Yeni ürün ekle

export async function createProduct(productData) {

    const response = await api.post(
        "/products",
        createProductPayload(productData)
    );

    return normalizeProduct(response.data.data);
}

// Ürün güncelle

export async function editProduct(productData) {

    const response = await api.put(
        `/products/${productData.id}`,
        createProductPayload(productData)
    );

    return normalizeProduct(response.data.data);
}

// Ürün sil

export async function removeProduct(productId) {

    const response = await api.delete(
        `/products/${productId}`
    );

    return response.data;
}

// Backend SKT durumlarını getir

export async function getProductStatuses() {

    const response = await api.get("/products/status");

    return response.data;
}
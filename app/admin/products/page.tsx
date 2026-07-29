"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";

type Product = {
  id: string;
  name: string;
  price: number;
  qty: number;
  category: string;
  status: string;
  image: string;
};

const CLOUD_NAME = "hz6og7ll";
const UPLOAD_PRESET = "black x";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [category, setCategory] = useState("Visa");
  const [status, setStatus] = useState("AVAILABLE");

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const snap = await getDocs(collection(db, "products"));

    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Product, "id">),
    }));

    setProducts(list);
  }

  async function uploadImage() {
    if (!image) return "";

    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", UPLOAD_PRESET);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: data,
      }
    );

    const file = await res.json();
    return file.secure_url;
  }

  async function addProduct() {
    if (!name || !price) {
      alert("Enter Product Name & Price");
      return;
    }

    setLoading(true);

    const imageUrl = await uploadImage();

    await addDoc(collection(db, "products"), {
      name,
      price: Number(price),
      qty: Number(qty),
      category,
      status,
      image: imageUrl,
      createdAt: new Date(),
    });

    setName("");
    setPrice("");
    setQty("");
    setImage(null);
    setPreview("");

    setLoading(false);
    loadProducts();
  }

  async function removeProduct(id: string) {
    await deleteDoc(doc(db, "products", id));
    loadProducts();
  }

  async function toggleStatus(id: string, current: string) {
    await updateDoc(doc(db, "products", id), {
      status: current === "AVAILABLE" ? "OUT OF STOCK" : "AVAILABLE",
    });

    loadProducts();
  }

  async function updatePrice(id: string, oldPrice: number) {
    const value = prompt("Enter New Price", String(oldPrice));

    if (!value) return;

    await updateDoc(doc(db, "products", id), {
      price: Number(value),
    });

    loadProducts();
  }

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-8">
          Product Management
        </h1>

        <div className="bg-[#151223] rounded-3xl p-6 mb-8">

          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product Name"
              className="bg-[#1A1630] rounded-xl p-3 text-white"
            />

            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              className="bg-[#1A1630] rounded-xl p-3 text-white"
            />

            <input
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="Quantity"
              className="bg-[#1A1630] rounded-xl p-3 text-white"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#1A1630] rounded-xl p-3 text-white"
            >
              <option>Visa</option>
              <option>Mastercard</option>
              <option>Amex</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-[#1A1630] rounded-xl p-3 text-white"
            >
              <option>AVAILABLE</option>
              <option>OUT OF STOCK</option>
            </select>

            <div className="bg-[#1A1630] rounded-xl p-3">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;

                  setImage(file);
                  setPreview(URL.createObjectURL(file));
                }}
                className="text-white"
              />

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-4 h-36 w-36 rounded-xl object-cover border border-purple-500"
                />
              )}
            </div>

          </div>

          <button
            onClick={addProduct}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-3 text-white font-bold"
          >
            {loading ? "Uploading..." : "Add Product"}
          </button>

        </div>

        <div className="space-y-5">
          {products.map((product: Product) => (
  <div
    key={product.id}
    className="rounded-2xl bg-[#151223] p-5 border border-white/5"
  >
    <div className="flex flex-col md:flex-row justify-between gap-5">
      <div className="flex gap-5">

        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-28 h-28 rounded-xl object-cover"
          />
        )}

        <div>
          <h2 className="text-2xl font-bold text-white">
            {product.name}
          </h2>

          <p className="text-yellow-400 mt-2">
            ₹{product.price}
          </p>

          <p className="text-green-400">
            Qty : {product.qty}
          </p>

          <p className="text-gray-400">
            {product.category}
          </p>

          <p
            className={`font-bold mt-2 ${
              product.status === "AVAILABLE"
                ? "text-green-500"
                : "text-red-500"
            }`}
          >
            {product.status}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">

        <button
          onClick={() =>
            updatePrice(product.id, product.price)
          }
          className="bg-blue-600 px-5 py-2 rounded-xl text-white"
        >
          Edit Price
        </button>

        <button
          onClick={() =>
            toggleStatus(product.id, product.status)
          }
          className="bg-yellow-500 px-5 py-2 rounded-xl text-black"
        >
          Stock ON/OFF
        </button>

        <button
          onClick={() =>
            removeProduct(product.id)
          }
          className="bg-red-600 px-5 py-2 rounded-xl text-white"
        >
          Delete
        </button>

      </div>
    </div>
  </div>
))}
</div>

      </div>

    </div>
  );
}
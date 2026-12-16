"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { products as defaultProducts } from "../components/products";
import type { Product } from "../components/types";

interface Order {
  id: string;
  orderId?: string;
  productName?: string;
  product?: string;
  category?: string;
  amount?: number | string;
  utr?: string;
  email?: string;
  userEmail?: string;
  userName?: string;
  status?: string;
  deliveryDetails?: string;
  deliveryMessage?: string;
  createdAt?: unknown;
}

interface EditableCard extends Product {
  available: boolean;
}

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState<"orders" | "cards" | "qr">("orders");

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [registeredUsersCount, setRegisteredUsersCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [deliveryText, setDeliveryText] = useState("");
  const [savingDelivery, setSavingDelivery] = useState(false);

  // Cards manager state
  const [adminCards, setAdminCards] = useState<EditableCard[]>([]);
  const [savingCardId, setSavingCardId] = useState<string | null>(null);

  // QR & UPI state
  const [qrImage, setQrImage] = useState<string>("/fampay-qr.png");
  const [upiId, setUpiId] = useState<string>("princecader@ptyes");
  const [savingPayment, setSavingPayment] = useState(false);

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        // 1. Orders
        let snapshot;
        try {
          const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
          snapshot = await getDocs(q);
        } catch {
          snapshot = await getDocs(collection(db, "orders"));
        }

        const list: Order[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Order, "id">),
        }));
        setOrders(list);

        // 2. Users count
        try {
          const usersSnap = await getDocs(collection(db, "users"));
          setRegisteredUsersCount(usersSnap.size);
        } catch {
          setRegisteredUsersCount(null);
        }

        // 3. Cards overrides from Firestore ("cards" collection)
        const firestoreCardsMap = new Map<string, Partial<EditableCard>>();
        try {
          const cardsSnap = await getDocs(collection(db, "cards"));
          cardsSnap.docs.forEach((d) => {
            firestoreCardsMap.set(d.id, d.data() as Partial<EditableCard>);
          });
        } catch {
          // Ignore if collection doesn't exist yet
        }

        const mergedCards: EditableCard[] = defaultProducts.map((p) => {
          const override = firestoreCardsMap.get(String(p.id));
          const resolvedPrice =
            override?.price !== undefined && String(override.price).trim() !== ""
              ? String(override.price)
              : String(p.price);

          return {
            ...p,
            price: resolvedPrice,
            cardHolder:
              typeof override?.cardHolder === "string" && override.cardHolder.trim()
                ? override.cardHolder
                : p.cardHolder,
            available:
              typeof override?.available === "boolean" ? override.available : true,
          };
        });
        setAdminCards(mergedCards);

        // 4. Payment QR & UPI settings ("settings/payment")
        try {
          const paymentSnap = await getDocs(collection(db, "settings"));
          const paymentDoc = paymentSnap.docs.find((d) => d.id === "payment");
          if (paymentDoc?.exists()) {
            const data = paymentDoc.data();
            if (typeof data.qrImage === "string" && data.qrImage.trim()) {
              setQrImage(data.qrImage);
            }
            if (typeof data.upiId === "string" && data.upiId.trim()) {
              setUpiId(data.upiId);
            }
          }
        } catch {
          // Keep default QR/UPI
        }
      } catch (err) {
        console.error("Failed to fetch admin data:", err);
        setError("Admin data load karne mein dikkat aayi.");
      } finally {
        setLoading(false);
      }
    };

    loadAdminData();
  }, []);

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const pendingCount = orders.filter((o) => {
      const s = (o.status || "Pending").toLowerCase();
      return s === "pending";
    }).length;

    const approvedCount = orders.filter((o) => {
      const s = (o.status || "").toLowerCase();
      return s === "completed" || s === "approved" || s === "delivered";
    }).length;

    const totalRevenue = orders
      .filter((o) => {
        const s = (o.status || "").toLowerCase();
        return s === "completed" || s === "approved" || s === "delivered";
      })
      .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);

    const uniqueEmailsFromOrders = new Set(
      orders
        .map((o) => (o.email || o.userEmail || "").trim().toLowerCase())
        .filter(Boolean)
    );

    return {
      totalOrders,
      pendingCount,
      approvedCount,
      totalRevenue,
      uniqueOrderUsers: uniqueEmailsFromOrders.size,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const s = (order.status || "Pending").toLowerCase();
      const isCompleted =
        s === "completed" || s === "approved" || s === "delivered";

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" ? isCompleted : s === statusFilter);

      const q = searchText.trim().toLowerCase();
      if (!q) return matchesStatus;

      const email = (order.email || order.userEmail || "").toLowerCase();
      const utr = (order.utr || "").toLowerCase();
      const product = (order.productName || order.product || "").toLowerCase();
      const category = (order.category || "").toLowerCase();

      return (
        matchesStatus &&
        (email.includes(q) ||
          utr.includes(q) ||
          product.includes(q) ||
          category.includes(q))
      );
    });
  }, [orders, searchText, statusFilter]);

  const openApproveModal = (order: Order) => {
    setActiveOrder(order);
    setDeliveryText(order.deliveryDetails || order.deliveryMessage || "");
  };

  const handleConfirmApproveAndDeliver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;

    if (!deliveryText.trim()) {
      alert("Please delivery message / code / details likhein.");
      return;
    }

    setSavingDelivery(true);
    try {
      await updateDoc(doc(db, "orders", activeOrder.id), {
        status: "Completed",
        deliveryDetails: deliveryText.trim(),
        deliveryMessage: deliveryText.trim(),
        deliveredAt: serverTimestamp(),
      });

      setOrders((prev) =>
        prev.map((item) =>
          item.id === activeOrder.id
            ? {
                ...item,
                status: "Completed",
                deliveryDetails: deliveryText.trim(),
                deliveryMessage: deliveryText.trim(),
              }
            : item
        )
      );

      setActiveOrder(null);
      setDeliveryText("");
    } catch (err) {
      console.error("Approve & deliver error:", err);
      alert("Order approve/deliver karne mein error aaya.");
    } finally {
      setSavingDelivery(false);
    }
  };

  const handleReject = async (orderId: string) => {
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: "Rejected",
      });
      setOrders((prev) =>
        prev.map((item) =>
          item.id === orderId ? { ...item, status: "Rejected" } : item
        )
      );
    } catch (err) {
      console.error("Reject error:", err);
      alert("Order reject nahi ho paya.");
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    const ok = window.confirm("Kya aap is order ko permanent delete karna chahte hain?");
    if (!ok) return;

    try {
      await deleteDoc(doc(db, "orders", orderId));
      setOrders((prev) => prev.filter((item) => item.id !== orderId));
    } catch (err) {
      console.error("Delete error:", err);
      alert("Order delete nahi ho paya.");
    }
  };

  const handleCopy = (text?: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
  };

  // Card field change handler
  const updateCardField = (
    id: string | number,
    patch: Partial<EditableCard>
  ) => {
    setAdminCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  // Save single card to Firestore ("cards/{id}")
  const handleSaveCard = async (card: EditableCard) => {
    const numericPrice = Number(card.price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      alert("Valid price enter karein.");
      return;
    }
    if (!card.cardHolder.trim()) {
      alert("Card holder name empty nahi hona chahiye.");
      return;
    }

    setSavingCardId(String(card.id));
    try {
      await setDoc(
        doc(db, "cards", String(card.id)),
        {
          price: numericPrice,
          cardHolder: card.cardHolder.trim(),
          available: card.available,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      alert(`${card.name} update ho gaya!`);
    } catch (err) {
      console.error("Card save error:", err);
      alert("Card update karne mein error aaya.");
    } finally {
      setSavingCardId(null);
    }
  };

  // QR Image file select -> base64 data URL
  const handleQrFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 900 * 1024) {
      alert("QR image 900KB se chhoti rakhein taaki Firestore mein aasani se save ho.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setQrImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Save QR & UPI to Firestore ("settings/payment")
  const handleSavePaymentSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrImage.trim() || !upiId.trim()) {
      alert("QR image aur UPI ID dono zaroori hain.");
      return;
    }

    setSavingPayment(true);
    try {
      await setDoc(
        doc(db, "settings", "payment"),
        {
          qrImage: qrImage.trim(),
          upiId: upiId.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      alert("QR Code & UPI ID update ho gaya!");
    } catch (err) {
      console.error("Payment settings save error:", err);
      alert("QR/UPI save karne mein error aaya.");
    } finally {
      setSavingPayment(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 24, color: "#fff" }}>
        Loading Admin Control Center...
      </div>
    );
  }

  if (error) {
    return <div style={{ padding: 24, color: "#f87171" }}>{error}</div>;
  }

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 1120,
        margin: "0 auto",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <h1 style={{ fontSize: 26, fontWeight: "bold", margin: 0 }}>
            CC ZONE — Admin Control Center
          </h1>
          <p style={{ color: "#a1a1aa", marginTop: 4, fontSize: 14 }}>
            Orders, QR code, UPI ID, card price, card holder name aur availability control
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/" style={navBtnStyle}>
            Storefront
          </Link>
          <Link href="/my-orders" style={navBtnStyle}>
            My Orders
          </Link>
          <Link href="/wallet" style={navBtnStyle}>
            Wallet
          </Link>
        </div>
      </div>

      {/* Main Section Switcher Tabs */}
      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <button
          onClick={() => setActiveSection("orders")}
          style={{
            ...tabBtnStyle,
            background: activeSection === "orders" ? "#7e22ce" : "#18181b",
            borderColor: activeSection === "orders" ? "#a855f7" : "#3f3f46",
          }}
        >
          Orders &amp; UTR
        </button>

        <button
          onClick={() => setActiveSection("cards")}
          style={{
            ...tabBtnStyle,
            background: activeSection === "cards" ? "#7e22ce" : "#18181b",
            borderColor: activeSection === "cards" ? "#a855f7" : "#3f3f46",
          }}
        >
          Cards (Price, Holder &amp; Stock)
        </button>

        <button
          onClick={() => setActiveSection("qr")}
          style={{
            ...tabBtnStyle,
            background: activeSection === "qr" ? "#7e22ce" : "#18181b",
            borderColor: activeSection === "qr" ? "#a855f7" : "#3f3f46",
          }}
        >
          QR Code &amp; UPI Settings
        </button>
      </div>

      {/* SECTION 1: ORDERS */}
      {activeSection === "orders" && (
        <>
          {/* Stats Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
              marginBottom: 22,
            }}
          >
            <div style={cardStyle}>
              <div style={labelStyle}>Total Orders</div>
              <div style={valueStyle}>{stats.totalOrders}</div>
            </div>

            <div style={cardStyle}>
              <div style={labelStyle}>Pending Orders</div>
              <div style={{ ...valueStyle, color: "#facc15" }}>
                {stats.pendingCount}
              </div>
            </div>

            <div style={cardStyle}>
              <div style={labelStyle}>Completed / Delivered</div>
              <div style={{ ...valueStyle, color: "#4ade80" }}>
                {stats.approvedCount}
              </div>
            </div>

            <div style={cardStyle}>
              <div style={labelStyle}>Completed Revenue</div>
              <div style={{ ...valueStyle, color: "#38bdf8" }}>
                ₹{stats.totalRevenue}
              </div>
            </div>

            <div style={cardStyle}>
              <div style={labelStyle}>
                {registeredUsersCount !== null
                  ? "Registered Users"
                  : "Order Users (Gmail)"}
              </div>
              <div style={{ ...valueStyle, color: "#c084fc" }}>
                {registeredUsersCount !== null
                  ? registeredUsersCount
                  : stats.uniqueOrderUsers}
              </div>
              <div style={{ fontSize: 11, color: "#a1a1aa", marginTop: 4 }}>
                Orders se unique Gmail: {stats.uniqueOrderUsers}
              </div>
            </div>
          </div>

          {/* Search & Status Filter */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 18,
            }}
          >
            <input
              type="text"
              placeholder="Gmail, UTR number, ya product search karein..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{
                flex: 1,
                minWidth: 240,
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #3f3f46",
                background: "#18181b",
                color: "#fff",
              }}
            />

            {["all", "pending", "completed", "rejected"].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "1px solid #3f3f46",
                  background: statusFilter === tab ? "#7e22ce" : "#18181b",
                  color: "#fff",
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <div style={{ ...cardStyle, textAlign: "center", padding: 30 }}>
              Is filter ya search ke hisaab se koi order nahi mila.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filteredOrders.map((order) => {
                const email = order.email || order.userEmail || "Not saved";
                const productTitle =
                  order.productName || order.product || "Unknown Product";
                const s = (order.status || "Pending").toLowerCase();
                const isCompleted =
                  s === "completed" || s === "approved" || s === "delivered";
                const isRejected = s === "rejected";
                const deliveredText =
                  order.deliveryDetails || order.deliveryMessage;

                return (
                  <div
                    key={order.id}
                    style={{
                      border: "1px solid #3f3f46",
                      borderRadius: 12,
                      padding: 16,
                      background: "#18181b",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            flexWrap: "wrap",
                          }}
                        >
                          <strong style={{ fontSize: 16 }}>{productTitle}</strong>
                          <span
                            style={{
                              fontSize: 12,
                              padding: "2px 8px",
                              borderRadius: 999,
                              background: "#27272a",
                              color: "#d4d4d8",
                            }}
                          >
                            {order.category || "General"}
                          </span>
                          <span
                            style={{
                              fontSize: 12,
                              padding: "2px 8px",
                              borderRadius: 999,
                              background: isCompleted
                                ? "#14532d"
                                : isRejected
                                ? "#7f1d1d"
                                : "#713f12",
                              color: "#fff",
                              textTransform: "uppercase",
                            }}
                          >
                            {isCompleted
                              ? "COMPLETED"
                              : isRejected
                              ? "REJECTED"
                              : order.status || "PENDING"}
                          </span>
                        </div>

                        <p style={{ margin: "8px 0 4px", fontSize: 14 }}>
                          <b>User Gmail:</b> {email}{" "}
                          {email !== "Not saved" && (
                            <button
                              onClick={() => handleCopy(email)}
                              style={miniBtnStyle}
                            >
                              Copy
                            </button>
                          )}
                        </p>

                        <p style={{ margin: "4px 0", fontSize: 14 }}>
                          <b>UTR Number:</b> {order.utr || "-"}{" "}
                          {order.utr && (
                            <button
                              onClick={() => handleCopy(order.utr)}
                              style={miniBtnStyle}
                            >
                              Copy
                            </button>
                          )}
                        </p>

                        <p style={{ margin: "4px 0", fontSize: 14 }}>
                          <b>Amount:</b> ₹{order.amount ?? "-"}
                        </p>

                        {deliveredText && (
                          <div
                            style={{
                              marginTop: 8,
                              padding: 10,
                              borderRadius: 8,
                              background: "#09090b",
                              border: "1px dashed #22c55e",
                              fontSize: 13,
                              color: "#bbf7d0",
                            }}
                          >
                            <b>Delivered Details:</b> {deliveredText}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <button
                          onClick={() => openApproveModal(order)}
                          style={{
                            padding: "8px 14px",
                            borderRadius: 8,
                            background: "#16a34a",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: "bold",
                          }}
                        >
                          Approve &amp; Deliver
                        </button>

                        <button
                          onClick={() => handleReject(order.id)}
                          style={{
                            padding: "8px 14px",
                            borderRadius: 8,
                            background: "#dc2626",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          style={{
                            padding: "8px 12px",
                            borderRadius: 8,
                            background: "#27272a",
                            color: "#f87171",
                            border: "1px solid #3f3f46",
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* SECTION 2: CARDS MANAGER (PRICE, CARD HOLDER NAME, AVAILABLE / UNAVAILABLE) */}
      {activeSection === "cards" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 14,
          }}
        >
          {adminCards.map((card) => (
            <div
              key={card.id}
              style={{
                border: "1px solid #3f3f46",
                borderRadius: 12,
                padding: 16,
                background: "#18181b",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <div>
                  <strong style={{ fontSize: 16 }}>{card.name}</strong>
                  <div style={{ fontSize: 12, color: "#a1a1aa" }}>
                    {card.category} • {card.network}
                  </div>
                </div>

                <span
                  style={{
                    fontSize: 12,
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: card.available ? "#14532d" : "#7f1d1d",
                    color: "#fff",
                    fontWeight: "bold",
                  }}
                >
                  {card.available ? "Available" : "Unavailable"}
                </span>
              </div>

              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  color: "#a1a1aa",
                  marginBottom: 4,
                }}
              >
                Price (₹)
              </label>
              <input
                type="number"
                value={card.price}
                onChange={(e) =>
                  updateCardField(card.id, { price: e.target.value })
                }
                style={inputStyle}
              />

              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  color: "#a1a1aa",
                  marginTop: 10,
                  marginBottom: 4,
                }}
              >
                Card Holder Name
              </label>
              <input
                type="text"
                value={card.cardHolder}
                onChange={(e) =>
                  updateCardField(card.id, { cardHolder: e.target.value })
                }
                style={inputStyle}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 12,
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: "#09090b",
                  border: "1px solid #27272a",
                }}
              >
                <span style={{ fontSize: 13 }}>Availability Status</span>
                <button
                  type="button"
                  onClick={() =>
                    updateCardField(card.id, { available: !card.available })
                  }
                  style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: 12,
                    background: card.available ? "#16a34a" : "#dc2626",
                    color: "#fff",
                  }}
                >
                  {card.available ? "Set Unavailable" : "Set Available"}
                </button>
              </div>

              <button
                type="button"
                disabled={savingCardId === String(card.id)}
                onClick={() => handleSaveCard(card)}
                style={{
                  marginTop: 12,
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "none",
                  background: "#7e22ce",
                  color: "#fff",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {savingCardId === String(card.id)
                  ? "Saving..."
                  : "Save Card Changes"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 3: QR CODE & UPI SETTINGS */}
      {activeSection === "qr" && (
        <form
          onSubmit={handleSavePaymentSettings}
          style={{
            border: "1px solid #3f3f46",
            borderRadius: 12,
            padding: 20,
            background: "#18181b",
            maxWidth: 640,
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 20 }}>
            Payment QR &amp; UPI ID Settings
          </h2>
          <p style={{ fontSize: 13, color: "#a1a1aa", marginBottom: 16 }}>
            Yahan se QR image ya UPI ID update karenge toh checkout page par turant update hoga.
          </p>

          <label
            style={{
              display: "block",
              fontSize: 12,
              color: "#a1a1aa",
              marginBottom: 6,
            }}
          >
            UPI ID
          </label>
          <input
            type="text"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="example@upi"
            style={inputStyle}
          />

          <label
            style={{
              display: "block",
              fontSize: 12,
              color: "#a1a1aa",
              marginTop: 14,
              marginBottom: 6,
            }}
          >
            QR Image Upload (PNG / JPG) ya Image Path / URL
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleQrFileChange}
            style={{ marginBottom: 8, fontSize: 13 }}
          />
          <input
            type="text"
            value={qrImage}
            onChange={(e) => setQrImage(e.target.value)}
            placeholder="/fampay-qr.png ya image URL"
            style={inputStyle}
          />

          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 10,
              background: "#09090b",
              border: "1px solid #27272a",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 12, color: "#a1a1aa", marginBottom: 8 }}>
              Live QR Preview
            </div>
            <img
              src={qrImage || "/fampay-qr.png"}
              alt="Admin QR Preview"
              style={{
                width: 190,
                height: 190,
                objectFit: "contain",
                background: "#fff",
                padding: 8,
                borderRadius: 10,
                margin: "0 auto",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={savingPayment}
            style={{
              marginTop: 16,
              padding: "10px 18px",
              borderRadius: 8,
              border: "none",
              background: "#16a34a",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {savingPayment ? "Saving..." : "Save QR & UPI"}
          </button>
        </form>
      )}

      {/* Delivery Message Box Modal */}
      {activeOrder && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.75)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            zIndex: 50,
          }}
        >
          <form
            onSubmit={handleConfirmApproveAndDeliver}
            style={{
              width: "100%",
              maxWidth: 480,
              background: "#18181b",
              border: "1px solid #3f3f46",
              borderRadius: 12,
              padding: 20,
              color: "#fff",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: 20 }}>
              Approve &amp; Deliver Order
            </h2>
            <p style={{ fontSize: 13, color: "#a1a1aa", marginBottom: 12 }}>
              <b>Product:</b>{" "}
              {activeOrder.productName || activeOrder.product || "Product"} |{" "}
              <b>User:</b>{" "}
              {activeOrder.email || activeOrder.userEmail || "N/A"}
            </p>

            <label style={{ display: "block", fontSize: 13, marginBottom: 6 }}>
              Delivery Details / Code / Message
            </label>
            <textarea
              rows={4}
              placeholder="Yahan customer ko deliver karne wala code, card details, ya message likhein..."
              value={deliveryText}
              onChange={(e) => setDeliveryText(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 8,
                border: "1px solid #3f3f46",
                background: "#09090b",
                color: "#fff",
                boxSizing: "border-box",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 14,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveOrder(null);
                  setDeliveryText("");
                }}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  background: "#27272a",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingDelivery}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  background: "#16a34a",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {savingDelivery ? "Delivering..." : "Confirm & Deliver"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const navBtnStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 8,
  background: "#27272a",
  color: "#fff",
  textDecoration: "none",
  fontSize: 13,
};

const tabBtnStyle: React.CSSProperties = {
  padding: "10px 16px",
  borderRadius: 8,
  border: "1px solid #3f3f46",
  color: "#fff",
  fontWeight: "bold",
  fontSize: 13,
  cursor: "pointer",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 8,
  border: "1px solid #3f3f46",
  background: "#09090b",
  color: "#fff",
  boxSizing: "border-box",
  fontSize: 14,
};

const cardStyle: React.CSSProperties = {
  border: "1px solid #3f3f46",
  borderRadius: 10,
  padding: 14,
  background: "#18181b",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#a1a1aa",
};

const valueStyle: React.CSSProperties = {
  fontSize: 22,
  fontWeight: "bold",
  marginTop: 4,
};

const miniBtnStyle: React.CSSProperties = {
  marginLeft: 6,
  padding: "2px 7px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid #52525b",
  background: "#27272a",
  color: "#e4e4e7",
  cursor: "pointer",
};

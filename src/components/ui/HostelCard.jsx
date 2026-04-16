import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";

export default function HostelCard({ hostel }) {
  const fullStars = Math.round(hostel.rating);
  const stars = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);

  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(hostel.id);

  // 💳 PAYMENT FUNCTION
  const handlePayment = async (hostel) => {
    try {
      const res = await fetch("http://localhost:5000/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: hostel.price,
        }),
      });

      const order = await res.json();

      if (!order?.id) {
        alert("Payment order failed");
        return;
      }

      const options = {
        key: "rzp_test_Se3hjsm1uPEurG",
        amount: order.amount,
        currency: order.currency,
        name: "Hostel Hunt",
        description: hostel.name,
        order_id: order.id,

        handler: function (response) {
          alert("Payment Successful 🎉");
          console.log("Payment response:", response);
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log("Payment Error:", error);
      alert("Payment failed");
    }
  };

  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -5 }}
    >
      {/* CLICKABLE DETAILS ONLY */}
      <Link className="card-link" to={`/hostels/${hostel.id}`}>
        <img
          className="card-image"
          src={hostel.image}
          alt={hostel.name}
          loading="lazy"
        />
        <h3>{hostel.name}</h3>
        <p className="card-location">{hostel.location}</p>

        <p className="rating-row">
          <span className="stars">{stars}</span>
          <span>
            {hostel.rating} ({hostel.reviews} reviews)
          </span>
        </p>

        <p>{hostel.distanceKm} km nearby</p>
        <p className="price">${hostel.price}/month</p>
      </Link>

      {/* BUTTONS SECTION (OUTSIDE LINK - FIXED) */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        
        {/* PAY BUTTON */}
        <button
          className="btn btn-primary"
          style={{ flex: 1 }}
          type="button"
          onClick={() => handlePayment(hostel)}
        >
          Pay Now
        </button>

        {/* WISHLIST BUTTON */}
        <button
          className={`btn ${favorite ? "btn-ghost" : "btn-secondary"}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(hostel.id);
          }}
          style={{ flex: 1 }}
        >
          {favorite ? "Remove" : "Wishlist"}
        </button>

      </div>
    </motion.article>
  );
}
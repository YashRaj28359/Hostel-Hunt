import { useParams } from "react-router-dom";
import { mockHostels } from "../data/mockHostels";
import { useEffect } from "react";

export default function PaymentPage() {
  const { id } = useParams();

  const hostel = mockHostels.find((item) => item.id === Number(id));

  // ✅ Load Razorpay script safely
  useEffect(() => {
    const loadScript = () => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    loadScript();
  }, []);

  if (!hostel) {
    return <h2 style={{ textAlign: "center" }}>Hostel not found</h2>;
  }

  // ✅ FIXED PAYMENT FUNCTION
  const handlePayment = async () => {
    try {
      if (!window.Razorpay) {
        alert("Razorpay not loaded. Refresh page ❌");
        return;
      }

      const res = await fetch("http://localhost:5000/api/payment/create-order", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    amount: 499
  })
});

      const data = await res.json();

      const options = {
        key: "rzp_test_Se3hjsm1uPEurG",
        amount: data.amount,
        currency: data.currency,
        name: hostel.name,
        description: "Hostel Booking",
        order_id: data.id,
        handler: function () {
          alert("Payment Successful ✅");
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Payment failed ❌");
    }
  };

  return (
    <main className="container">
      <h1>Complete Your Payment</h1>

      <div className="card" style={{ maxWidth: "400px", margin: "20px auto" }}>
        <h2>{hostel.name}</h2>
        <p>{hostel.location}</p>
        <p>Price: ${hostel.price}/month</p>

        <hr style={{ margin: "15px 0" }} />

        <h3>Select Payment Method</h3>

        <button
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: "10px" }}
          onClick={handlePayment}
        >
          Pay with UPI
        </button>

        <button
          className="btn btn-primary"
          style={{ width: "100%", marginBottom: "10px" }}
          onClick={() => alert("Card payment coming soon 💳")}
        >
          Pay with Card
        </button>

        <button
          className="btn btn-primary"
          style={{ width: "100%" }}
          onClick={() => alert("Booking Confirmed (Cash on Arrival) 🏠")}
        >
          Cash on Arrival
        </button>
      </div>
    </main>
  );
}
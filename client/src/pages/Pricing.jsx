import React, { useEffect, useState } from "react";
import PricingCard from "./PricingCard";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import card4 from "../assets/card4.png";
import card5 from "../assets/card5.png";
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Pricing() {
    const [plans, setPlans] = useState([]);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/student/plans');
                setPlans(res.data);
            } catch (err) {
                console.error("Failed to fetch plans", err);
            }
        };
        fetchPlans();
    }, []);

    const handleSubscribe = async (plan) => {
        if (!user) {
            Swal.fire({
                title: 'Login Required',
                text: "Please login to subscribe to a plan",
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: 'Login'
            }).then((result) => {
                if (result.isConfirmed) navigate('/login');
            });
            return;
        }

        try {
            const token = localStorage.getItem('token');
            // Confirm first
            const result = await Swal.fire({
                title: `Subscribe to ${plan.name}?`,
                text: `Price: ₹${plan.price}`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Yes, Subscribe'
            });

            if (result.isConfirmed) {
                await axios.post('http://localhost:5000/api/student/subscribe', { plan_id: plan.id }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                Swal.fire('Success', 'Subscribed successfully!', 'success');
                navigate('/courses'); // Redirect to courses
            }
        } catch (err) {
            Swal.fire('Error', err.response?.data?.message || 'Subscription failed', 'error');
        }
    };

    // Helper to map DB plan to UI images
    const getCardImages = (planName) => {
        if (planName.includes("College")) return [{ img: card4, text: "For Colleges & Universities" }, { img: card2, text: "Common Timings" }];
        if (planName.includes("Employee")) return [{ img: card1, text: "1-1 Individuals" }, { img: card2, text: "Choose Timings" }];
        return [{ img: card1, text: "1-1 Individuals" }, { img: card2, text: "Flexible Timings" }];
    };

    const getScale = (index) => {
        if (index === 1) return "scale-105";
        return "scale-90";
    };

    const getFormattedTitle = (name) => {
        // Simple heuristic to break lines
        if (name.includes("Transformation")) return <>Complete <br /> Transformation Program</>;
        if (name.includes("Employee")) return <>Employee<br />Program</>;
        return name;
    }

    return (
        <div className="relative min-h-screen bg-[#003F7D] px-4 py-8 flex flex-col items-center">

            {/* Page heading */}
            <div className="text-center mt-15 mb-24">
                <h1 className="text-4xl md:text-4xl font-bold">
                    <span className="text-white">Our </span>
                    <span className="text-orange-500">Pricing</span>
                </h1>
            </div>

            {/* Pricing cards container */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center z-10 relative mt-20 flex-wrap">
                {plans.length > 0 ? plans.map((plan, index) => (
                    <div key={plan.id} className={`transform ${getScale(index)} transition-transform hover:scale-105`}>
                        <PricingCard
                            title={getFormattedTitle(plan.name)}
                            price={`₹${plan.price}`}
                            taxText="+ Tax"
                            description1="(Exclusive of GST & Taxes)"
                            cardImages={getCardImages(plan.name)}
                            buttonText="Choose Plan"
                            bottomImage={card3}
                            onButtonClick={() => handleSubscribe(plan)}
                        />
                    </div>
                )) : (
                    <p className="text-white">Loading plans...</p>
                )}
            </div>

            {/* Footer background image */}
            <img
                src={card5}
                alt="Footer Background"
                className="absolute bottom-0 -left-3 w-full object-contain z-0"
            />
        </div>
    );
}
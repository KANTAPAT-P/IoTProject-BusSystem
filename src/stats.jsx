// src/App.jsx
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "./firebase.js";
import "./App.css";
import { useAuth } from "./contexts/authContext/index.jsx";
import { useNavigate } from "react-router-dom";
import { doSignOut } from "./auth.js";

function StatusCard({ title, value, active, positiveText, negativeText }) {
    return (
        <div className="card">
            <h2>{title}</h2>
            <p className={`status ${active ? "active" : "inactive"}`}>
                {active ? positiveText : negativeText}
            </p>
            {value !== undefined && <p className="value">{value}</p>}
        </div>
    );
}

function LogoutButton() {
    const { setUserLoggedIn } = useAuth();

    const handleLogout = async () => {
        await doSignOut();
        setUserLoggedIn(false);
        navigate("/login")
    }

    return <button onClick={handleLogout} className="logout-button">Logout</button>
}

function Stats() {
    const { currentUser, userLoggedIn } = useAuth()
    const navigate = useNavigate()
    const [latestData, setLatestData] = useState(null);

    useEffect(() => {
        const latestRef = ref(db, "BusSystem/Latest");
        onValue(latestRef, (snapshot) => {
            if (snapshot.exists()) {
                setLatestData(snapshot.val());
            }
        });
    }, []);

    useEffect(() => {
        if (currentUser === null) {
            navigate("/login")
        }
    }, [currentUser])

    return (
        <div className="app">
            <div style={{display: "flex", flexDirection:"row"}}>
                {currentUser && (
                    <b style={{ padding: "20px" }}>
                        You are signed in as {currentUser.email}
                    </b>
                )}
                <div style={{ display:"flex", justifyContent:"center", alignContent:"center", padding:"5px"}}>
                    <LogoutButton />
                </div>
            </div>
            <h1>📦 Stock Dashboard</h1>

            {latestData ? (
                <div className="content">
                    {/* Timestamp */}
                    <p className="timestamp">
                        {new Date(latestData.timestamp).toLocaleString()}
                    </p>

                    {/* Station status */}
                    <div className="row">
                        <StatusCard
                            title="สถานี A"
                            value={`จำนวนสินค้า: ${latestData.station_A_count}`}
                            active={latestData.station_A_status}
                            positiveText="รถกำลังจอดที่สถานีนี้"
                            negativeText="ไม่มีรถที่สถานีนี้"
                        />
                        <StatusCard
                            title="สถานี B"
                            value={`จำนวนสินค้า: ${latestData.station_B_count}`}
                            active={latestData.station_B_status}
                            positiveText="รถกำลังจอดที่สถานีนี้"
                            negativeText="ไม่มีรถที่สถานีนี้"
                        />
                    </div>

                    {/* Bus status */}
                    <div className="row">
                        <StatusCard
                            title="รถคันที่ 1"
                            active={latestData.bus1_Status}
                            positiveText="รถว่าง"
                            negativeText="รถเต็ม"
                        />
                        <StatusCard
                            title="รถคันที่ 2"
                            active={latestData.bus2_Status}
                            positiveText="รถว่าง"
                            negativeText="รถเต็ม"
                        />
                        <StatusCard
                            title="รถคันที่ 3"
                            active={latestData.bus3_Status}
                            positiveText="รถว่าง"
                            negativeText="รถเต็ม"
                        />
                    </div>
                </div>
            ) : (
                <p className="loading">Loading...</p>
            )}
        </div>
    );
}

export default Stats;

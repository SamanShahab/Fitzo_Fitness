
import { useRef, useState } from "react";
import * as faceapi from "face-api.js";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Smile, Camera, CheckCircle, XCircle } from "lucide-react";


export default function FaceLogin() {
  const videoRef = useRef();
  const [status, setStatus] = useState("");
  const [step, setStep] = useState(0); // 0: idle, 1: loading, 2: success, 3: error
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const startCamera = async () => {
    setStatus("");
    setStep(1);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setStep(0);
    } catch (e) {
      setStatus("Camera access denied");
      setStep(3);
    }
  };

  const loadModels = async () => {
    setLoading(true);
    setStatus("Loading AI models...");
    await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
    await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
    await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
    setStatus("Models loaded. Start camera.");
    setLoading(false);
  };

  const scanFace = async () => {
    setStatus("");
    setStep(1);
    try {
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        setStatus("Face not detected. Try again.");
        setStep(3);
        return;
      }

      const { data } = await API.post("/face/verify", {
        descriptor: Array.from(detection.descriptor)
      });

      localStorage.setItem("user", JSON.stringify(data));
      setStatus("Login successful!");
      setStep(2);
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (e) {
      setStatus("Face login failed. Try again.");
      setStep(3);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      position: "relative",
      padding: 0
    }}>
      {/* Floating Gradient Circles */}
      <div style={{
        position: "absolute", top: 40, left: 60, width: 120, height: 120,
        background: "radial-gradient(circle, #00bfff 0%, transparent 70%)",
        borderRadius: "50%", opacity: 0.18, zIndex: 1
      }} />
      <div style={{
        position: "absolute", bottom: 80, right: 80, width: 90, height: 90,
        background: "radial-gradient(circle, #9c27b0 0%, transparent 70%)",
        borderRadius: "50%", opacity: 0.15, zIndex: 1
      }} />

      <div style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: 420,
        background: "rgba(255,255,255,0.97)",
        borderRadius: 24,
        boxShadow: "0 12px 40px rgba(0,191,255,0.13)",
        padding: 36,
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <div style={{
          width: 70,
          height: 70,
          background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
          boxShadow: "0 4px 18px rgba(0,191,255,0.18)"
        }}>
          <Smile size={38} color="white" />
        </div>
        <h2 style={{
          fontSize: "2rem",
          fontWeight: 700,
          background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          margin: 0,
          letterSpacing: "-0.02em"
        }}>
          Face ID Login
        </h2>
        <p style={{ color: "#64748b", fontSize: 16, margin: "8px 0 18px 0", textAlign: "center" }}>
          Sign in securely with your face. Fast, modern, and private.
        </p>

        <div style={{
          width: 260,
          height: 200,
          background: "#f3f6fa",
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
          boxShadow: "0 2px 10px rgba(0,191,255,0.07)"
        }}>
          <video ref={videoRef} autoPlay width="220" style={{ borderRadius: 12, background: "#e0e7ef" }} />
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
          <button
            onClick={loadModels}
            disabled={loading}
            style={{
              background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
              color: "white",
              border: "none",
              borderRadius: 10,
              padding: "10px 18px",
              fontWeight: 600,
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              gap: 6,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1
            }}
          >
            <Camera size={18} /> Load AI Models
          </button>
          <button
            onClick={startCamera}
            style={{
              background: "linear-gradient(135deg, #9c27b0 0%, #00bfff 100%)",
              color: "white",
              border: "none",
              borderRadius: 10,
              padding: "10px 18px",
              fontWeight: 600,
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              gap: 6
            }}
          >
            <Camera size={18} /> Start Camera
          </button>
        </div>
        <button
          onClick={scanFace}
          style={{
            width: "100%",
            padding: "14px",
            background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
            color: "white",
            border: "none",
            borderRadius: 12,
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: 10,
            boxShadow: "0 2px 10px rgba(0,191,255,0.13)"
          }}
        >
          <Smile size={20} style={{ marginRight: 6, marginBottom: -3 }} /> Scan & Login
        </button>

        {/* Status Message */}
        {status && (
          <div style={{
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 8,
            color:
              step === 2 ? "#22c55e" :
              step === 3 ? "#ef4444" :
              "#64748b",
            fontWeight: 500,
            fontSize: 15
          }}>
            {step === 2 && <CheckCircle size={18} color="#22c55e" />}
            {step === 3 && <XCircle size={18} color="#ef4444" />}
            {step !== 2 && step !== 3 && <Camera size={18} color="#64748b" />}
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

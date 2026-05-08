import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  QrCode,
  ShieldCheck,
  AlertTriangle,
  Scan,
  Link,
  Camera,
  CameraOff,
  X,
} from "lucide-react";
import Card from "../../shared/Card";
import Button from "../../shared/Button";
import Input from "../../shared/Input";
import { useAppContext } from "../../../context/AppContext";

const QuishingAnalyzer = () => {
  const [qrText, setQrText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const { addAlert, addHistory, addXp } = useAppContext();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scannerRef = useRef(null);
  const canvasRef = useRef(null);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // When cameraActive becomes true and video element mounts, attach the stream
  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.onloadedmetadata = () => {
        videoRef.current
          .play()
          .then(() => {
            setCameraReady(true);
            startQRScanning();
          })
          .catch((err) => {
            console.error("Video play failed:", err);
            setCameraError("Could not start video playback.");
          });
      };
    }
  }, [cameraActive]);

  const startCamera = async () => {
    setCameraError("");
    setCameraReady(false);
    try {
      if (!("BarcodeDetector" in window)) {
        setCameraError(
          "Your browser does not support QR scanning with BarcodeDetector. Please use Chrome, Edge, or a supported browser, or paste the QR link manually.",
        );
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
      });
      streamRef.current = stream;
      // Set state so the <video> element renders into the DOM
      setCameraActive(true);
      // The useEffect above will attach the stream once the video element is mounted
    } catch (err) {
      console.error("Camera access failed:", err);
      if (err.name === "NotAllowedError") {
        setCameraError(
          "Camera access was denied. Please allow camera permission in your browser settings.",
        );
      } else if (err.name === "NotFoundError") {
        setCameraError("No camera found on this device.");
      } else if (err.name === "NotReadableError") {
        setCameraError("Camera is in use by another application.");
      } else {
        setCameraError("Could not access camera: " + err.message);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (scannerRef.current) {
      clearInterval(scannerRef.current);
      scannerRef.current = null;
    }
    setCameraActive(false);
    setCameraReady(false);
  };

  const startQRScanning = () => {
    if (scannerRef.current) clearInterval(scannerRef.current);

    scannerRef.current = setInterval(() => {
      if (!videoRef.current || !canvasRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video.readyState !== video.HAVE_ENOUGH_DATA) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0);

      // Use BarcodeDetector API if available (Chrome, Edge, Android)
      if ("BarcodeDetector" in window) {
        const detector = new BarcodeDetector({ formats: ["qr_code"] });
        detector
          .detect(canvas)
          .then((barcodes) => {
            if (barcodes.length > 0) {
              const decoded = barcodes[0].rawValue;
              setQrText(decoded);
              stopCamera();
              addAlert({
                type: "info",
                message: "QR Code detected from camera!",
              });
            }
          })
          .catch(() => {});
      }
    }, 400);
  };

  const handleScan = async () => {
    if (!qrText.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/check-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: qrText }),
      });
      const data = await response.json();
      setResult(data);
      addHistory({
        type: "QR Scan",
        value: qrText,
        classification: data.classification,
      });
      addXp(25, "QR Inspector");
      if (data.classification !== "Safe") {
        addAlert({ type: "error", message: "Malicious QR Link Detected!" });
      }
    } catch (error) {
      console.error("Scan failed:", error);
      addAlert({
        type: "error",
        message: "Failed to scan — backend might be offline.",
      });
    } finally {
      setLoading(false);
    }
  };

  const simulateScan = () => {
    const mocks = [
      "https://gift-amazon-redeem.co/win",
      "https://official-banking-update.net/login",
      "https://free-coffee-rewards.org/claim",
      "https://verify-account-paypal.xyz/secure",
      "https://www.google.com",
    ];
    setQrText(mocks[Math.floor(Math.random() * mocks.length)]);
  };

  return (
    <div
      className="page"
      style={{ display: "flex", flexDirection: "column", gap: 24 }}
    >
      {/* Header */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "var(--primary)",
            marginBottom: 6,
          }}
        >
          <QrCode size={24} />
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            Quishing Analyzer
          </h2>
        </div>
        <p style={{ color: "var(--muted)" }}>
          Decode and analyze QR code links to prevent credential harvesting
          attacks.
        </p>
      </div>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {/* Left: Scanner Input */}
        <div style={{ flex: "1 1 320px" }}>
          <Card title="QR Code Scanner" icon={Scan}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginTop: 8,
              }}
            >
              {/* Camera Area */}
              {cameraActive ? (
                <div
                  style={{
                    position: "relative",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "2px solid var(--primary)",
                    background: "#000",
                    minHeight: 250,
                  }}
                >
                  <video
                    ref={videoRef}
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      objectFit: "cover",
                      minHeight: 250,
                    }}
                    autoPlay
                    playsInline
                    muted
                  />
                  <canvas ref={canvasRef} style={{ display: "none" }} />

                  {/* Scanning overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: 160,
                      height: 160,
                      border: "3px solid rgba(59,130,246,0.6)",
                      borderRadius: 12,
                      boxShadow: "0 0 0 9999px rgba(0,0,0,0.35)",
                      animation: "pulse 2s ease infinite",
                    }}
                  />

                  {/* Close btn */}
                  <button
                    onClick={stopCamera}
                    style={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      background: "rgba(239,68,68,0.9)",
                      border: "none",
                      borderRadius: 8,
                      color: "white",
                      padding: "6px 10px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    <X size={14} /> Close
                  </button>

                  {/* Status */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 8,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(0,0,0,0.75)",
                      padding: "6px 14px",
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 600,
                      color: cameraReady ? "var(--success)" : "var(--primary)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cameraReady
                      ? "📸 Scanning for QR code..."
                      : "⏳ Starting camera..."}
                  </div>
                </div>
              ) : (
                <div
                  onClick={simulateScan}
                  style={{
                    padding: 28,
                    border: "2px dashed var(--border)",
                    borderRadius: 12,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    cursor: "pointer",
                    background: "rgba(255,255,255,0.02)",
                    transition: "border-color 0.2s",
                  }}
                >
                  <Scan size={36} style={{ color: "var(--muted)" }} />
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--muted)",
                    }}
                  >
                    Click to Simulate QR Scan
                  </p>
                  <p style={{ fontSize: 11, color: "var(--muted)" }}>
                    Or use camera below
                  </p>
                </div>
              )}

              {cameraError && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    color: "var(--danger)",
                    fontSize: 12,
                  }}
                >
                  <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                  <span>{cameraError}</span>
                </div>
              )}

              {/* Camera Button */}
              <Button
                variant={cameraActive ? "danger" : "ghost"}
                onClick={cameraActive ? stopCamera : startCamera}
                style={{ width: "100%" }}
              >
                {cameraActive ? (
                  <>
                    <CameraOff size={16} /> Stop Camera
                  </>
                ) : (
                  <>
                    <Camera size={16} /> Open Camera to Scan QR
                  </>
                )}
              </Button>

              {/* Manual Input */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <Input
                    icon={Link}
                    placeholder="Paste decoded QR link..."
                    value={qrText}
                    onChange={(e) => setQrText(e.target.value)}
                  />
                </div>
                <Button
                  onClick={handleScan}
                  loading={loading}
                  disabled={!qrText.trim()}
                >
                  Analyze
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: Results */}
        <div
          style={{
            flex: "1 1 300px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {result ? (
            <div
              className="card"
              style={{
                border: `1px solid ${result.classification === "Safe" ? "var(--success)" : "var(--danger)"}`,
                background:
                  result.classification === "Safe"
                    ? "rgba(16,185,129,0.06)"
                    : "rgba(239,68,68,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                {result.classification === "Safe" ? (
                  <ShieldCheck size={22} style={{ color: "var(--success)" }} />
                ) : (
                  <AlertTriangle size={22} style={{ color: "var(--danger)" }} />
                )}
                <h3
                  style={{
                    fontSize: 17,
                    fontWeight: 800,
                    color:
                      result.classification === "Safe"
                        ? "var(--success)"
                        : "var(--danger)",
                  }}
                >
                  {result.classification === "Safe"
                    ? "QR Link is Safe"
                    : "Malicious QR Detected"}
                </h3>
              </div>

              <div
                className="card"
                style={{
                  background: "rgba(0,0,0,0.2)",
                  marginBottom: 14,
                  padding: 12,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: "var(--muted)",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  Decoded URL
                </div>
                <p
                  style={{
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    wordBreak: "break-all",
                  }}
                >
                  {qrText}
                </p>
              </div>

              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                Risk Score:{" "}
                <span
                  style={{
                    color:
                      result.score > 50 ? "var(--danger)" : "var(--success)",
                  }}
                >
                  {result.score}%
                </span>
              </div>

              <div
                style={{
                  height: 6,
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 10,
                  overflow: "hidden",
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${result.score}%`,
                    background:
                      result.score > 50 ? "var(--danger)" : "var(--success)",
                    borderRadius: 10,
                    transition: "width 0.8s ease",
                  }}
                />
              </div>

              {result.explanations && result.explanations.length > 0 && (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "var(--muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Analysis
                  </div>
                  {result.explanations.map((ex, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: "var(--primary)",
                          marginTop: 6,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 12, lineHeight: 1.5 }}>
                        {ex}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Card>
              <div
                style={{
                  padding: 20,
                  textAlign: "center",
                  color: "var(--muted)",
                }}
              >
                <QrCode
                  size={44}
                  style={{ margin: "0 auto 14px", opacity: 0.3 }}
                />
                <p style={{ fontWeight: 600, fontSize: 14 }}>
                  No QR code scanned yet
                </p>
                <p style={{ fontSize: 12, marginTop: 6 }}>
                  Use the camera or paste a link to analyze
                </p>
              </div>
            </Card>
          )}

          {/* Safety Tips */}
          <Card title="QR Safety Tips" icon={ShieldCheck}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginTop: 8,
              }}
            >
              {[
                "Never scan QR codes from untrusted public places",
                "Verify the URL before entering any credentials",
                "Use your phone's built-in QR scanner for URL preview",
                "Report suspicious QR codes to authorities",
              ].map((tip, i) => (
                <div
                  key={i}
                  style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                >
                  <div
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "var(--success)",
                      marginTop: 6,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    {tip}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default QuishingAnalyzer;

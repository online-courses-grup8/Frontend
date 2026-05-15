"use client";

import { getAssetPath } from "@/lib/assets";
import { TicketProps } from "@/types/event/Ticket";
import html2canvas from "html2canvas";
import React, { useRef } from "react";

interface DownloadTicketButtonProps {
  ticket: TicketProps;
}

const DownloadTicketButton: React.FC<DownloadTicketButtonProps> = ({
  ticket,
}) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  /** Waits for all <img> elements inside a container to finish loading. */
  const waitForImages = (container: HTMLElement): Promise<void[]> => {
    const imgs = Array.from(container.querySelectorAll<HTMLImageElement>("img"));
    return Promise.all(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete && img.naturalWidth > 0) {
              resolve();
            } else {
              img.onload = () => resolve();
              img.onerror = () => resolve(); // resolve anyway to not block the download
            }
          })
      )
    );
  };

  const handleDownload = async () => {
    if (!ticketRef.current) return;

    try {
      const element = ticketRef.current;
      element.style.display = "block";

      // Wait for all images (logo from Azure, QR code) to fully load
      await waitForImages(element);

      const canvas = await html2canvas(element, {
        useCORS: true,
        scale: 2,
        backgroundColor: "#ffffff",
      });

      element.style.display = "none";

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `ticket-${ticket.slug}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    } catch (error) {
      console.error("Error generating ticket:", error);
    }
  };

  return (
    <>
      <button
        onClick={handleDownload}
        className="bg-edpurple text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-edblue transition-colors flex items-center gap-2"
      >
        <i className="fa-solid fa-download"></i>
        Download Ticket
      </button>

      {/* Hidden Ticket Template for Capture */}
      <div
        ref={ticketRef}
        style={{
          display: "none",
          position: "fixed",
          left: "-9999px",
          top: "0",
          width: "500px",
          padding: "40px",
          backgroundColor: "white",
          borderRadius: "20px",
          fontFamily: "var(--font-poppins), sans-serif",
        }}
      >
        <div
          style={{
            border: "2px solid #5b3aee",
            borderRadius: "15px",
            padding: "30px",
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Decorative Circle */}
          <div
            style={{
              position: "absolute",
              top: "-50px",
              right: "-50px",
              width: "150px",
              height: "150px",
              backgroundColor: "rgba(91, 58, 238, 0.05)",
              borderRadius: "50%",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "32px",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div>
              <div style={{ marginBottom: "16px" }}>
                <img
                  src={getAssetPath("img", "logo.png")}
                  alt="Logo"
                  crossOrigin="anonymous"
                  style={{ height: "40px", width: "auto" }}
                />
              </div>
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#241442",
                  marginBottom: "4px",
                }}
              >
                {ticket.title}
              </h1>
              <p style={{ color: "#5b3aee", fontWeight: "500" }}>
                Official Event Ticket
              </p>
            </div>
            <div
              style={{
                backgroundColor: "#f8bc24",
                color: "#000000",
                padding: "8px 16px",
                borderRadius: "8px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "12px",
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}
              >
                {ticket.month}
              </span>
              <span style={{ fontSize: "20px" }}>{ticket.day}</span>
              <span style={{ display: "block", fontSize: "12px" }}>
                {ticket.year}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
              marginBottom: "32px",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "12px",
                  color: "#4f536c",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "4px",
                }}
              >
                Time
              </p>
              <p style={{ color: "#241442", fontWeight: "600" }}>
                {ticket.timeRange}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "12px",
                  color: "#4f536c",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "4px",
                }}
              >
                Location
              </p>
              <p style={{ color: "#241442", fontWeight: "600" }}>
                {ticket.location}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontSize: "12px",
                  color: "#4f536c",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "4px",
                }}
              >
                Ticket ID
              </p>
              <p
                style={{
                  color: "#241442",
                  fontWeight: "bold",
                  fontFamily: "monospace",
                }}
              >
                #TK-{ticket.ticketId.toString().padStart(6, "0")}
              </p>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              position: "relative",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#4f536c",
                fontStyle: "italic",
                maxWidth: "200px",
              }}
            >
              * Please present this ticket at the entrance. Each ticket is
              unique and valid for one entry only.
            </div>
            <div
              style={{
                backgroundColor: "#ffffff",
                padding: "8px",
                border: "1px solid #f3f4f6",
                borderRadius: "8px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              }}
            >
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=TICKET_ID_${ticket.ticketId}`}
                alt="QR Code"
                width={100}
                height={100}
                crossOrigin="anonymous"
              />
            </div>
          </div>

          {/* Bottom Border Accent */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "8px",
              backgroundColor: "#5b3aee",
            }}
          />
        </div>
      </div>
    </>
  );
};

export default DownloadTicketButton;

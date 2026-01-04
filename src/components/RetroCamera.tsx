import React, { useRef, useEffect, useState } from "react";
import { PolaroidPhoto } from "../types";

interface RetroCameraProps {
	onTakePhoto: (photo: PolaroidPhoto) => void;
	isCapturing: boolean;
	setIsCapturing: (isCapturing: boolean) => void;
}

const RetroCamera: React.FC<RetroCameraProps> = ({
	onTakePhoto,
	isCapturing,
	setIsCapturing,
}) => {
	const videoRef = useRef<HTMLVideoElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);

	const captions = [
		"Jolly Times",
		"Winter Magic",
		"Season's Greetings",
		"Warm & Cozy",
		"Pure Joy",
		"Merry & Bright",
		"Cozy Cocoa Vibes",
		"Under the Mistletoe",
		"Holly Jolly",
		"Festive Cheer",
		"Snow Day Fun",
		"Christmas Spirit",
	];

	const getRandomCaption = (): string => {
		return captions[Math.floor(Math.random() * captions.length)];
	};

	useEffect(() => {
		const startCamera = async () => {
			try {
				const stream = await navigator.mediaDevices.getUserMedia({
					video: {
						width: 640,
						height: 640,
						facingMode: "user",
					},
				});

				if (videoRef.current) {
					videoRef.current.srcObject = stream;
				}
			} catch (error) {
				console.error("Error accessing camera:", error);
				// Create a fallback video element with a static image
				if (videoRef.current) {
					const canvas = document.createElement("canvas");
					canvas.width = 640;
					canvas.height = 640;
					const ctx = canvas.getContext("2d");
					if (ctx) {
						// Draw a placeholder image
						ctx.fillStyle = "#888";
						ctx.fillRect(0, 0, 640, 640);
						ctx.fillStyle = "#fff";
						ctx.font = "20px Arial";
						ctx.textAlign = "center";
						ctx.fillText("Camera not available", 320, 320);
						videoRef.current.src = canvas.toDataURL();
					}
				}
			}
		};

		startCamera();

		return () => {
			// Cleanup stream when component unmounts
			if (videoRef.current && videoRef.current.srcObject) {
				const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
				tracks.forEach((track) => track.stop());
			}
		};
	}, []);

	const takePhoto = () => {
		if (isCapturing) return;

		setIsCapturing(true);

		// Create a simulated photo
		const canvas = document.createElement("canvas");
		canvas.width = 640;
		canvas.height = 640;
		const ctx = canvas.getContext("2d");

		if (ctx) {
			// Create a festive background
			const gradient = ctx.createLinearGradient(0, 0, 640, 640);
			gradient.addColorStop(0, "#C41E3A"); // Christmas red
			gradient.addColorStop(1, "#006A4E"); // Christmas green
			ctx.fillStyle = gradient;
			ctx.fillRect(0, 0, 640, 640);

			// Add some snowflakes
			ctx.fillStyle = "white";
			for (let i = 0; i < 20; i++) {
				ctx.beginPath();
				ctx.arc(
					Math.random() * 640,
					Math.random() * 640,
					2 + Math.random() * 3,
					0,
					Math.PI * 2
				);
				ctx.fill();
			}

			// Add a Christmas tree
			ctx.fillStyle = "#006A4E";
			ctx.beginPath();
			ctx.moveTo(320, 400);
			ctx.lineTo(200, 520);
			ctx.lineTo(440, 520);
			ctx.fill();

			// Add tree trunk
			ctx.fillStyle = "#8B4513";
			ctx.fillRect(290, 520, 60, 40);

			// Add star
			ctx.fillStyle = "#FFD700";
			ctx.beginPath();
			ctx.moveTo(320, 380);
			ctx.lineTo(330, 410);
			ctx.lineTo(360, 410);
			ctx.lineTo(335, 430);
			ctx.lineTo(345, 460);
			ctx.lineTo(320, 440);
			ctx.lineTo(295, 460);
			ctx.lineTo(305, 430);
			ctx.lineTo(280, 410);
			ctx.lineTo(310, 410);
			ctx.fill();
		}

		// Convert to Base64
		const imageData = canvas.toDataURL("image/jpeg", 0.8);

		// Generate random rotation
		const rotation = (Math.random() - 0.5) * 20;

		// Create photo object
		const photo: PolaroidPhoto = {
			id: crypto.randomUUID(),
			imageData,
			caption: getRandomCaption(),
			timestamp: Date.now(),
			rotation,
			x: 100, // Initial position near camera
			y: window.innerHeight - 550, // Near camera position
			isDeveloping: true,
		};

		onTakePhoto(photo);

		// Reset capturing state after 1 second
		setTimeout(() => {
			setIsCapturing(false);
		}, 1000);
	};

	return (
		<div className="camera-body w-80 h-96 relative">
			{/* Camera Body */}
			<div className="absolute inset-0 bg-gradient-to-b from-gray-700 to-gray-800 rounded-lg border-4 border-gray-900">
				{/* Camera Top */}
				<div className="absolute top-0 left-0 right-0 h-16 bg-gray-900 rounded-t-lg flex items-center justify-center">
					<div className="text-white text-lg font-bold">CHRISTMAS</div>
				</div>

				{/* Viewfinder */}
				<div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-48 h-36 bg-black rounded border-2 border-gray-600">
					<video
						ref={videoRef}
						autoPlay
						playsInline
						muted
						className="w-full h-full object-cover rounded"
					/>
				</div>

				{/* Camera Lens */}
				<div className="camera-lens w-16 h-16 top-24 left-1/2 transform -translate-x-1/2 -translate-y-8"></div>

				{/* Camera Flash */}
				<div className="camera-flash w-12 h-12 top-4 right-4"></div>

				{/* Shutter Button */}
				<div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
					<button
						onClick={takePhoto}
						disabled={isCapturing}
						className={`camera-shutter w-16 h-16 rounded-full flex items-center justify-center transition-all ${
							isCapturing ? "opacity-50 cursor-not-allowed" : "hover:scale-110"
						}`}
					>
						<div className="w-8 h-8 bg-white rounded-full"></div>
					</button>
					{isCapturing && (
						<div className="text-white text-xs text-center mt-2 animate-pulse">
							Capturing...
						</div>
					)}
				</div>

				{/* Film Slot */}
				<div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-48 h-8 bg-gray-900 rounded border-2 border-gray-700"></div>
			</div>

			{/* Hidden Canvas for capturing */}
			<canvas ref={canvasRef} className="hidden" />
		</div>
	);
};

export default RetroCamera;

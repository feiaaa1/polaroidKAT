import React, { useState, useEffect } from "react";
import RetroCamera from "./components/RetroCamera";
import PolaroidPhoto from "./components/PolaroidPhoto";
import Snowfall from "./components/Snowfall";
import { PolaroidPhoto as PolaroidPhotoType } from "./types";

const App: React.FC = () => {
	const [photos, setPhotos] = useState<PolaroidPhotoType[]>([]);
	const [isCapturing, setIsCapturing] = useState(false);

	const handleTakePhoto = (photo: PolaroidPhotoType) => {
		setPhotos((prev: PolaroidPhotoType[]) => [...prev, photo]);
	};

	const handleDragEnd = (id: string, x: number, y: number) => {
		setPhotos((prev: PolaroidPhotoType[]) =>
			prev.map((p: PolaroidPhotoType) => (p.id === id ? { ...p, x, y } : p))
		);
	};

	return (
		<div className="relative min-h-screen bg-gradient-to-b from-christmas-red to-christmas-green overflow-hidden">
			{/* Snowfall Effect */}
			<Snowfall />

			{/* Header */}
			<header className="text-center py-8">
				<h1 className="text-6xl font-display text-white mb-2 drop-shadow-lg">
					Christmas Polaroid
				</h1>
				<p className="text-xl text-white opacity-90">
					Capture your holiday memories
				</p>
			</header>

			{/* Main Content */}
			<main className="relative flex flex-col items-center justify-center min-h-screen">
				{/* Camera Section */}
				<div className="relative mb-8">
					<RetroCamera
						onTakePhoto={handleTakePhoto}
						isCapturing={isCapturing}
						setIsCapturing={setIsCapturing}
					/>

					{/* Camera Label */}
					<div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-white text-sm font-bold">
						Vintage Camera
					</div>
				</div>

				{/* Instructions */}
				<div className="text-center text-white mb-8">
					<p className="text-lg">Click the shutter button to take a photo</p>
					<p className="text-sm opacity-80">
						Drag photos to arrange your holiday wall
					</p>
				</div>

				{/* Photo Wall */}
				<div className="relative flex-1 w-full">
					{photos.map((photo) => (
						<PolaroidPhoto
							key={photo.id}
							photo={photo}
							onDragEnd={handleDragEnd}
						/>
					))}
				</div>
			</main>

			{/* Footer */}
			<footer className="text-center py-4 text-white opacity-70">
				<p>Happy Holidays! 🎄</p>
			</footer>
		</div>
	);
};

export default App;

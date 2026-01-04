import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PolaroidPhoto } from "../types";

interface PolaroidPhotoProps {
	photo: PolaroidPhoto;
	onDragEnd: (id: string, x: number, y: number) => void;
}

const PolaroidPhoto: React.FC<PolaroidPhotoProps> = ({
	photo,
	onDragEnd,
}: PolaroidPhotoProps) => {
	const handleDragEnd = (_event: any, info: any) => {
		onDragEnd(photo.id, photo.x + info.offset.x, photo.y + info.offset.y);
	};

	return (
		<AnimatePresence>
			<motion.div
				key={photo.id}
				className="polaroid-frame"
				initial={{
					y: photo.y + 100,
					x: photo.x,
					scale: 0.8,
					opacity: 0,
					rotate: 0,
				}}
				animate={{
					y: photo.y,
					x: photo.x,
					scale: 1,
					opacity: 1,
					rotate: photo.rotation,
				}}
				transition={{
					type: "spring",
					stiffness: 260,
					damping: 20,
					duration: 0.8,
				}}
				drag
				dragMomentum={false}
				onDragEnd={handleDragEnd}
				style={{
					position: "absolute",
					zIndex: 10,
				}}
			>
				{/* Photo */}
				<motion.div
					className="relative"
					animate={{
						filter: photo.isDeveloping
							? "blur(12px) brightness(1.8) grayscale(0.8) sepia(0.3)"
							: "blur(0px) brightness(1) grayscale(0) sepia(0)",
					}}
					transition={{
						duration: 4,
						ease: "easeInOut",
						onComplete: () => {
							// Photo development complete
						},
					}}
				>
					<img
						src={photo.imageData}
						alt={photo.caption}
						className="w-full h-48 object-cover rounded-md"
					/>

					{/* Developing overlay */}
					{photo.isDeveloping && (
						<div className="absolute inset-0 bg-black bg-opacity-20 rounded-md flex items-center justify-center">
							<span className="text-white text-sm font-bold">
								Developing...
							</span>
						</div>
					)}
				</motion.div>

				{/* Caption */}
				<div className="polaroid-caption">{photo.caption}</div>

				{/* Shadow */}
				<div className="polaroid-shadow"></div>
			</motion.div>
		</AnimatePresence>
	);
};

export default PolaroidPhoto;

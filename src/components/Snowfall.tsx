import React, { useEffect, useState } from "react";

interface Snowflake {
	id: string;
	left: number;
	top: number;
	size: number;
	delay: number;
	duration: number;
}

const Snowfall: React.FC = () => {
	const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

	useEffect(() => {
		// Generate 50 snowflakes
		const generateSnowflakes = () => {
			const flakes: Snowflake[] = [];
			for (let i = 0; i < 50; i++) {
				flakes.push({
					id: `snowflake-${i}`,
					left: Math.random() * 100, // percentage
					top: Math.random() * -100, // start above viewport
					size: 2 + Math.random() * 4, // 2-6px
					delay: Math.random() * 5, // 0-5s
					duration: 5 + Math.random() * 10, // 5-15s
				});
			}
			setSnowflakes(flakes);
		};

		generateSnowflakes();
	}, []);

	return (
		<>
			{snowflakes.map((flake) => (
				<div
					key={flake.id}
					className="snowflake"
					style={{
						left: `${flake.left}%`,
						top: `${flake.top}%`,
						fontSize: `${flake.size}px`,
						animationDelay: `${flake.delay}s`,
						animationDuration: `${flake.duration}s`,
					}}
				>
					❄
				</div>
			))}
		</>
	);
};

export default Snowfall;

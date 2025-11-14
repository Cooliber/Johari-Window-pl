import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { dataManager } from '../dataManager';
import { Milestone, JourneyPhase } from '../types';
import BlurText from './BlurText';
import ClickSpark from './ClickSpark';

const ProgressTracker: React.FC = () => {
	const [completed, setCompleted] = useState<number>(0);
	const [total, setTotal] = useState<number>(1);

	useEffect(() => {
		const progress = (dataManager as any).getUserProgress?.() || { completedSections: [] };
		const milestones: Milestone[] = (dataManager as any).getMilestones ? (dataManager as any).getMilestones() : [];
		setTotal(Math.max(1, milestones.length));
		setCompleted(progress.completedSections ? progress.completedSections.length : 0);
	}, []);

	const percent = Math.round((completed / total) * 100);

	return (
		<section className="py-8">
			<div className="max-w-4xl mx-auto px-4">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-lg font-semibold text-white">Postęp</h3>
					<div className="text-sm text-gray-300">{percent}%</div>
				</div>

				<ClickSpark sparkColor="#06b6d4" sparkSize={6} sparkRadius={12} sparkCount={6}>
					<div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden border border-gray-700">
						<div
							className="h-4 bg-cyan-400 transition-all"
							style={{ width: `${percent}%` }}
						/>
					</div>
				</ClickSpark>

				<div className="mt-3 text-xs text-gray-400">
					Sekcje ukończone: {completed} / {total}
				</div>
			</div>
		</section>
	);
};

export default ProgressTracker;
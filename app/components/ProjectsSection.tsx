'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ProjectModal from './ProjectModal';
import VulkanRenderingEngine from './projects/VulkanRenderingEngine';
import ProjectileMotionSimulator from './projects/ProjectileMotionSimulator';
import PixelAdventure from './projects/PixelAdventure';
import CloudArchitectureCapstone from './projects/CloudArchitectureCapstone';
import DatabaseDesignCapstone from "./projects/DatabaseDesignCapstone";
import SearchAlgorithms from "./projects/SearchAlgorithms";
import NextHome from './projects/NextHome';

const projects = [
	{
		title: 'Vulkan Rendering Engine',
		description: 'Designed and built a 3D graphics rendering engine in C++ 20 using the Vulkan API.',
		image: '/IBL2_gizmo_bloom.png',
		tags: ['C++', 'Vulkan'],
		component: VulkanRenderingEngine,
	},
	{
		title: 'Projectile Motion Simulator',
		description: 'A physics-based simulator for modeling motion in two dimensions. Written in C++ using the OpenGL API.',
		image: '/ProjectileMotion.png',
		tags: ['C++', 'OpenGL'],
		component: ProjectileMotionSimulator,
	},
	{
		title: 'Pixel Adventure',
		description: 'A fast paced 2D platformer developed with SFML as the graphics library.',
		image: '/PixelAdventure.png',
		tags: ['C++', 'SFML', 'Tiled'],
		component: PixelAdventure,
	},
	{
		title: 'Next Home',
		description: 'Developed a real-estate app for predicting housing market prices.',
		image: '/pic2.png',
		tags: ['React', 'Tailwind', 'D3.js', 'Fast API', 'Pandas', 'Scikit-learn'],
		component: NextHome,
	},
	{
		title: 'AWS Cloud Architectures Capstone',
		description: 'Designed a serverless, highly available, multi-region AWS cloud solution for a media startup.',
		image: '/CloudArchitectureDiagram.png',
		tags: ['AWS', 'Cloud Computing', 'Serverless'],
		component: CloudArchitectureCapstone,
	},
	{
		title: 'Database Design Capstone',
		description: 'A high-distinction capstone project for designing and building a relational database for a business.',
		image: '/DatabaseDesign.png',
		tags: ['Database Design', 'MySQL', 'PHP', 'Requirement Engineering'],
		component: DatabaseDesignCapstone,
	},
	{
		title: 'Grid Search',
		description: 'A project for implementing various search algorithms for traversing a 2D grid.',
		image: '/problem.jpg',
		tags: ['Python', 'Algorithms', 'Heuristic Search'],
		component: SearchAlgorithms,
	}
];

export default function ProjectsSection() {
	const [selectedProject, setSelectedProject] = useState<null | typeof projects[0]>(null);

	return (
		<section className="pb-20 pt-4 px-4">
			<div className="max-w-6xl mx-auto">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="text-3xl font-bold mb-12 text-center"
				>
					Featured Projects
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{projects.map((project, index) => (
						<div
							key={index}
							onClick={() => setSelectedProject(project)}
							className="cursor-pointer"
						>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.2 }}
								className="group relative bg-gray-900/50 rounded-xl overflow-hidden backdrop-blur-sm border border-gray-800 hover:shadow-lg transition-shadow"
							>
								<div className="aspect-video relative overflow-hidden">
									<Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
									<div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent transition-transform duration-300 group-hover:scale-105" />
								</div>
								<div className="p-6">
									<h3 className="text-xl font-bold mb-2">{project.title}</h3>
									<p className="text-gray-400 mb-4">{project.description}</p>
									<div className="flex flex-wrap gap-2">
										{project.tags.map((tag, i) => (
											<span key={i} className="text-sm px-3 py-1 bg-gray-800 rounded-full">
												{tag}
											</span>
										))}
									</div>
								</div>
							</motion.div>
						</div>
					))}
				</div>
			</div>

			{selectedProject && (
				<ProjectModal onClose={() => setSelectedProject(null)} >
					<selectedProject.component/>
				</ProjectModal>
			)}
		</section>
	);
}

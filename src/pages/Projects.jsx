import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

import { projects } from '../data/projects';

const Projects = () => {

    return (
        <div className="container mx-auto px-6 pt-12 pb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">All Projects</h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                    A collection of my work in product design, branding, and web development.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                        <Link to={`/projects/${project.id}`}>
                            <Card className="group cursor-pointer border-0 shadow-none bg-transparent hover:shadow-none hover:bg-transparent p-0">
                                <div className="overflow-hidden rounded-2xl aspect-[4/3] mb-6 relative">
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                                    />
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-2xl font-medium mb-2 group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                                        <p className="text-muted-foreground text-lg">{project.category}</p>
                                    </div>
                                    <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Projects;

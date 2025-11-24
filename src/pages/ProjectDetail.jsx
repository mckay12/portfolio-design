import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data/projects';
import { Button } from '../components/ui/Button';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projects.find((p) => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <h1 className="text-4xl font-medium mb-4">Project not found</h1>
                <Link to="/projects">
                    <Button>Back to Projects</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Hero Image */}
            <div className="w-full h-[60vh] md:h-[80vh] relative bg-muted">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
                    <div className="container mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Link to="/projects" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors">
                                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
                            </Link>
                            <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">{project.title}</h1>
                            <p className="text-xl text-muted-foreground">{project.category}</p>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
                    {/* Sidebar / Meta */}
                    <div className="md:col-span-1 space-y-8">
                        <div>
                            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Description</h3>
                            <p className="text-lg leading-relaxed whitespace-pre-line">{project.description}</p>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl font-medium mb-4">The Challenge</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.challenge}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl font-medium mb-4">The Solution</h2>
                            {Array.isArray(project.solution) ? (
                                <ul className="list-disc pl-5 space-y-4 text-lg text-muted-foreground leading-relaxed">
                                    {project.solution.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.solution}</p>
                            )}
                        </motion.div>

                        {project.role && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">My Role</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.role}</p>
                            </motion.div>
                        )}

                        {project.tools && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">Tools Used</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">{project.tools}</p>
                            </motion.div>
                        )}

                        {project.process && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">Design Process</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.process}</p>
                            </motion.div>
                        )}

                        {project.deliverables && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">Key Deliverables</h2>
                                <ul className="list-disc pl-5 space-y-4 text-lg text-muted-foreground leading-relaxed">
                                    {project.deliverables.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        )}

                        {project.impact && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">Impact & Results</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.impact}</p>
                            </motion.div>
                        )}

                        {project.conclusion && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-2xl font-medium mb-4">Conclusion</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{project.conclusion}</p>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Gallery */}
                <div className="mt-20 space-y-8">
                    <h2 className="text-2xl font-medium mb-8">Project Gallery</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {project.gallery.map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="rounded-2xl overflow-hidden bg-muted"
                            >
                                <img
                                    src={image}
                                    alt={`${project.title} gallery ${index + 1}`}
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetail;

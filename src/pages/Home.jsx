import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

import { projects } from '../data/projects';

const Home = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = formData;
        const subject = `Portfolio Contact from ${name}`;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
        window.location.href = `mailto:michealkpelle5@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <div className="flex flex-col gap-32 pb-20">
            {/* Hero Section */}
            <section className="container mx-auto px-6 pt-20 md:pt-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <h1 className="text-6xl md:text-8xl font-medium tracking-tighter leading-[1.1] mb-8">
                        Designing digital <br />
                        <span className="text-muted-foreground">experiences that feel</span> <br />
                        human.
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
                        I'm a Product Designer crafting clean, intuitive, and meaningful interfaces.
                        Focusing on simplicity and micro-interactions.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="/projects">
                            <Button size="lg" className="rounded-full px-8 text-base">
                                View Work
                            </Button>
                        </Link>
                        <a href="#about">
                            <Button variant="tertiary" size="lg" className="text-base group">
                                About Me <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </section>

            {/* Work Section */}
            <section id="work" className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-16">
                    <h2 className="text-4xl font-medium tracking-tight">Selected Work</h2>
                    <Link to="/projects">
                        <Button variant="tertiary" className="hidden md:flex">View All Projects</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.slice(0, 4).map((project, index) => (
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
                <div className="mt-12 md:hidden text-center">
                    <Link to="/projects">
                        <Button variant="tertiary">View All Projects</Button>
                    </Link>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="bg-secondary/50 py-32">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-medium tracking-tight mb-8">About Me</h2>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    I believe that good design is invisible. It's about removing friction and letting the user achieve their goals effortlessly.
                                </p>
                                <p>
                                    With over 5 years of experience in product design, I've worked with startups and established companies to build digital products that are not only functional but also delightful to use.
                                </p>
                                <p>
                                    My approach is rooted in user research and rapid prototyping, ensuring that every decision is backed by data and user feedback.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                                {/* Placeholder for profile image */}
                                <img
                                    src="/profile-pic.jpg"
                                    alt="Portrait"
                                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="container mx-auto px-6 max-w-2xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">Let's work together.</h2>
                    <p className="text-xl text-muted-foreground mb-12">
                        Have a project in mind? I'd love to hear about it.
                    </p>

                    <form className="text-left space-y-4" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium ml-1">Name</label>
                                <Input
                                    id="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                            <textarea
                                id="message"
                                className="flex min-h-[120px] w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all resize-y"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <Button size="lg" type="submit" className="w-full md:w-auto px-8 mt-4">
                            Send Message
                        </Button>
                    </form>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;

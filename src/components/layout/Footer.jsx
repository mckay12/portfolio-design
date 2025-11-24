import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-secondary py-12 mt-24">
            <div className="container mx-auto px-6 text-center">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} MK Design. All rights reserved.
                </p>
                <div className="mt-4 flex justify-center gap-6">
                    <a href="https://x.com/micheal_kpelle" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
                    <a href="https://www.linkedin.com/in/michael-kpelle-6b367a367/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                    <a href="https://dribbble.com/Micky05" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dribbble</a>
                    <a href="https://www.behance.net/kpellemcheal" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Behance</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

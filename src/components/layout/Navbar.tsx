
import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-tech-blue font-mono text-xl font-bold">
          <span className="text-tech-white">&lt;</span>
          SUBRAT
          <span className="text-tech-white">/&gt;</span>
        </a>

        {isMobile ? (
          <>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleMenu}
              className="text-foreground z-50"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>

            {isMenuOpen && (
              <div className="fixed inset-0 glass flex flex-col justify-center items-center">
                <nav className="flex flex-col gap-8 text-center">
                  {menuItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={toggleMenu}
                      className="text-lg font-medium hover:text-tech-blue transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                  <div className="flex justify-center gap-4 mt-6">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:text-tech-blue transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/subratphuyal/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:text-tech-blue transition-colors"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </nav>
              </div>
            )}
          </>
        ) : (
          <nav className="flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium hover:text-tech-blue transition-colors"
              >
                {item.name}
              </a>
            ))}
            <div className="flex gap-4 ml-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass hover:text-tech-blue transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/subratphuyal/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full glass hover:text-tech-blue transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;

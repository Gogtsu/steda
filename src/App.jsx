import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, Phone, MapPin, Clock, Star, Scissors, Sparkles, Heart } from 'lucide-react';
import './App.css';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setIsMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="app">
            {/* Navigation */}
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container nav-container">
                    <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="STEDA Salon" />
                    </div>

                    <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <a onClick={() => scrollToSection('about')}>Despre Noi</a>
                        <a onClick={() => scrollToSection('services')}>Servicii</a>
                        <a onClick={() => scrollToSection('contact')}>Contact</a>
                        <button className="btn-primary mobile-only" onClick={() => scrollToSection('contact')}>
                            Programează-te
                        </button>
                    </div>

                    <div className="nav-actions">
                        <button className="btn-primary desktop-only" onClick={() => scrollToSection('contact')}>
                            Programează-te
                        </button>
                        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <span className="pre-title">Frumusețe care te reprezintă</span>
                    <h1>STEDA Salon București</h1>
                    <p className="subtitle">
                        Servicii de înfrumusețare într-un spațiu cald și modern, unde tu ești pe primul loc.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary" onClick={() => scrollToSection('contact')}>Programează-te</button>
                        <button className="btn-secondary" onClick={() => scrollToSection('services')}>Descoperă serviciile</button>
                    </div>
                </div>
            </header>

            {/* About Section */}
            <section id="about" className="section about">
                <div className="container about-grid">
                    <div className="about-text">
                        <span className="section-eyebrow">Povestea Noastră</span>
                        <h2>Bun venit la STEDA</h2>
                        <p className="lead-text">
                            La STEDA, frumusețea este despre naturalețe, echilibru și atenție la detalii.
                            Fiecare client este unic, iar misiunea noastră este să îți punem în valoare trăsăturile.
                        </p>
                        <div className="features-list">
                            <div className="feature-item">
                                <div className="feature-icon"><Heart size={20} /></div>
                                <div>
                                    <strong>Atmosferă prietenoasă</strong>
                                    <p>Te vei simți ca acasă din prima clipă.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Sparkles size={20} /></div>
                                <div>
                                    <strong>Produse Premium</strong>
                                    <p>Utilizăm doar branduri de top pentru rezultate impecabile.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon"><Scissors size={20} /></div>
                                <div>
                                    <strong>Experți Dedicați</strong>
                                    <p>Echipa noastră este în continuă perfecționare.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="about-image-wrapper">
                        <div className="image-card">
                            <img src={`${import.meta.env.BASE_URL}hero-bg.png`} alt="Interior Salon" />
                        </div>
                        <div className="image-bg-deco"></div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="section bg-cream">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-eyebrow">Ce oferim</span>
                        <h2>Serviciile Noastre</h2>
                        <p>Răsfață-te cu servicii complete de înfrumusețare</p>
                    </div>

                    <div className="services-grid">
                        {[
                            { name: "Manichiură", image: "mani.jpg" },
                            { name: "Pedichiură", image: "pedi.jpg" },
                            { name: "Cosmetică", image: "cos.jpg" },
                            { name: "Coafor", image: "coa.jpg" },
                            { name: "Masaj", image: "mas.jpg" },
                            { name: "Tratamente faciale", image: "fac.jpg" },
                            { name: "Remodelare corporală", image: "remod.jpg" }
                        ].map((service, index) => (
                            <div className="service-card" key={index}>
                                <img
                                    src={`${import.meta.env.BASE_URL}${service.image}`}
                                    alt={service.name}
                                    className="service-img"
                                />
                                <h3>{service.name}</h3>
                                <p>Servicii complete de {service.name.toLowerCase()} pentru o experiență de neuitat.</p>
                                <a onClick={() => scrollToSection('contact')} className="service-link">Vezi detalii &rarr;</a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-eyebrow">Portofoliu</span>
                        <h2>Galerie Foto</h2>
                        <p>Inspirație pentru următorul tău look</p>
                    </div>
                    <div className="gallery-grid">
                        <div className="gallery-item">
                            <img src={`${import.meta.env.BASE_URL}gallery1.jpg`} alt="Coafură Blond" />
                            <div className="gallery-overlay">
                                <span>Facebook</span>
                            </div>
                        </div>
                        <div className="gallery-item">
                            <img src={`${import.meta.env.BASE_URL}gallery2.jpg`} alt="Manichiură" />
                            <div className="gallery-overlay">
                                <span>Facebook</span>
                            </div>
                        </div>
                        <div className="gallery-item">
                            <img src={`${import.meta.env.BASE_URL}gallery3.jpg`} alt="Interior Salon" />
                            <div className="gallery-overlay">
                                <span>Instagram</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section testimonials">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Ce spun clientele noastre</h2>
                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
                            </div>
                            <p>„O experiență minunată! Atmosfera este foarte relaxantă, iar fetele sunt extrem de talentate. Recomand cu drag!”</p>
                            <span className="author">— Andreea P.</span>
                        </div>
                        <div className="testimonial-card">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
                            </div>
                            <p>„Am plecat foarte mulțumită de noul meu look. Culoarea a ieșit exact cum îmi doream. Mulțumesc, STEDA!”</p>
                            <span className="author">— Maria D.</span>
                        </div>
                        <div className="testimonial-card">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
                            </div>
                            <p>„Un salon elegant și curat. Serviciile de manichiură sunt impecabile. Mă întorc cu plăcere de fiecare dată.”</p>
                            <span className="author">— Elena I.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section bg-image-contact">
                <div className="container contact-container">
                    <div className="contact-info-card">
                        <h2>Contactează-ne</h2>
                        <p>Te așteptăm cu drag pentru o programare!</p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <MapPin className="contact-icon" />
                                <div>
                                    <strong>Adresa</strong>
                                    <p>Calea Dorobanți 102, București</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <Phone className="contact-icon" />
                                <div>
                                    <strong>Telefon</strong>
                                    <p>07xx xxx xxx</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <Clock className="contact-icon" />
                                <div>
                                    <strong>Program</strong>
                                    <p>Luni - Vineri: 10:00 - 20:00</p>
                                    <p>Sâmbătă: 10:00 - 16:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="#" className="social-icon"><Instagram /></a>
                            <a href="#" className="social-icon"><Facebook /></a>
                        </div>
                    </div>

                    <div className="booking-card">
                        <h3>Solicită o programare</h3>
                        <form className="booking-form" onSubmit={(e) => { e.preventDefault(); alert('Mulțumim! Te vom contacta în curând.'); }}>
                            <div className="form-group">
                                <label>Nume complet</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Număr telefon</label>
                                <input type="tel" required />
                            </div>
                            <div className="form-group">
                                <label>Serviciu dorit</label>
                                <select>
                                    <option value="">Alege...</option>
                                    <option value="hair">Coafor & Styling</option>
                                    <option value="color">Vopsit</option>
                                    <option value="nails">Manichiură</option>
                                    <option value="face">Cosmetică</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-primary full-width">Trimite Solicitarea</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <h3>STEDA</h3>
                            <p>Salon de înfrumusețare & îngrijire personală</p>
                        </div>
                        <div className="footer-links">
                            <a onClick={() => scrollToSection('about')}>Despre</a>
                            <a onClick={() => scrollToSection('services')}>Servicii</a>
                            <a onClick={() => scrollToSection('contact')}>Contact</a>
                            <a href="#">Termeni și Condiții</a>
                        </div>
                    </div>
                    <div className="copyright">
                        <p>&copy; {new Date().getFullYear()} STEDA Salon. Toate drepturile rezervate.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;

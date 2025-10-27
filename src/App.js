import React, { useState, useEffect } from 'react';
import './App.css'; 
const ROTATING_TEXTS = ["3D animation", "web design", "mobile design"];
const STRATEGY_STEPS = [
    { 
        id: 1, 
        title: "Collect Ideas", 
        description: "Nulla vitae elit libero pharetra augue dapibus. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam quis." 
    },
    { 
        id: 2, 
        title: "Data Analysis", 
        description: "Vivamus sagittis lacus vel augue laoreet. Sed posuere consectetur est at lobortis. Donec id elit non mi porta gravida." 
    },
    { 
        id: 3, 
        title: "Finalize Product", 
        description: "Cras mattis consectetur purus sit amet. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum." 
    },
];
const serviceCards = [
    { title: "Web Design", imgUrl: "image1.png", description: "Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget. Fusce dapibus tellus." },
    { title: "Graphic Design", imgUrl: "image2.png", description: "Maecenas faucibus mollis interdum. Vivamus sagittis lacus vel augue laoreet. Sed posuere consectetur." },
    { title: "3D Animation", imgUrl: "image3.png", description: "Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna scelerisque." },
];
const WHY_CHOOSE_US_DATA = [
    { 
        id: 1, 
        title: "Professional Design", 
        content: "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel." 
    },
    { 
        id: 2, 
        title: "Top-Notch Support", 
        content: "Curabitur blandit tempus porttitor. Donec id elit non mi porta gravida at eget metus. Vestibulum id ligula porta felis euismod semper. Nulla vitae elit libero, a pharetra augue." 
    },
    { 
        id: 3, 
        title: "Header and Slider Options", 
        content: "Aenean lacinia bibendum nulla sed consectetur. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Integer posuere erat a ante venenatis dapibus." 
    },
];
const COMPANY_STATS = [
    { count: "1000+", label: "Completed Projects", icon: '✅' },
    { count: "50K+", label: "Happy Customers", icon: '🎉' },
    { count: "20+", label: "Awards Won", icon: '🏆' },
];

const TEAM_MEMBERS = [
    { name: "Coriss Ambady", role: "Financial Analyst", contact: ['twitter', 'facebook', 'instagram'], img: 'person1.jpeg' },
    { name: "Cory Zamora", role: "Marketing Specialist", contact: ['twitter', 'facebook', 'instagram'], img: 'person2.jpg' },
    { name: "Nikolas Brooten", role: "Sales Manager", contact: ['twitter', 'facebook', 'instagram'], img: 'person3.jpg' },
    { name: "Jackie Sanders", role: "Investment Planner", contact: ['twitter', 'facebook', 'instagram'], img: 'person4.jpg' },
];
const WhyChooseUsSection = () => {
    const [expandedIndex, setExpandedIndex] = useState(1); 
    const toggleAccordion = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };
    return (
        <section className="choose-us-section">
            <div className="choose-us-container">
                <div className="choose-us-illustration">
                    <img 
                        src="choose.png" // Placeholder image URL
                        alt="Creative Design Illustration" 
                        onError={(e) => { 
                            e.target.onerror = null; 
                            e.target.src = "https://placehold.co/550x450/f0f7ff/1526da?text=Creative+Design+Illustration";
                        }}
                    />
                </div>
                <div className="choose-us-content">
                    <p className="section-subtitle">WHY CHOOSE US?</p>
                    <h2 className="section-title">We bring solutions to make life easier.</h2>
                    
                    <div className="accordion-list">
                        {WHY_CHOOSE_US_DATA.map((item) => {
                            const isExpanded = expandedIndex === item.id;
                            return (
                                <div 
                                    key={item.id} 
                                    className="accordion-item"
                                    onClick={() => toggleAccordion(item.id)}
                                >
                                    <div className="accordion-header">
                                        <span className="accordion-title">{item.title}</span>
                                        <span className={`accordion-icon ${isExpanded ? 'rotated' : ''}`}>
                                            &#x25BC; {/* Down Arrow */}
                                        </span>
                                    </div>
                                    <div className={`accordion-content ${isExpanded ? 'expanded' : ''}`}>
                                        <p className="accordion-description">
                                            {item.content}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
const CompanyFactsSection = () => {
    return (
        <section className="company-facts-section">
            <div className="company-facts-container">
                <div className="company-facts-header">
                    <p className="section-subtitle-dark">COMPANY FACTS</p>
                    <h2 className="section-title-dark">We are proud of our design team</h2>
                    <p className="facts-header-description">Just sit back and relax while we take care of your business needs for you.</p>
                </div>
                
                {/* Stats Grid */}
                <div className="stats-grid">
                    {COMPANY_STATS.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <span className="stat-icon">{stat.icon}</span>
                            <h3 className="stat-count">{stat.count}</h3>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    ))}
                </div>
                <div className="team-grid">
                    {TEAM_MEMBERS.map((member, index) => (
                        <div key={index} className="team-member-card">
                            <div className="member-image-wrapper">
                                <img 
                                    src={member.img}
                                    alt={member.name}
                                    className="member-image"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = `https://placehold.co/150x150/f0f7ff/1526da?text=${member.name.split(' ')[0]}`;
                                    }}
                                />
                            </div>
                            <h4 className="member-name">{member.name}</h4>
                            <p className="member-role">{member.role}</p>
                            <p className="member-description">Fermentum massa justo sit amet risus morbi leo.</p>
                            <div className="member-socials">
                                {member.contact.map((social, i) => (
                                    <a key={i} href="#" className="social-icon">{social[0].toUpperCase()}</a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-top-cta">
                <div className="cta-content">
                    <h2 className="cta-title">Join our community by using our services and grow your business.</h2>
                    <button className="cta-button">Try It For Free</button>
                </div>
            </div>
            
            <div className="footer-main-content">
                <div className="footer-column footer-about">
                    <h4 className="footer-title">Sandbox</h4>
                    <p className="footer-text">© 2025 Sandbox.</p>
                    <p className="footer-text">All rights reserved.</p>
                    <div className="footer-socials">
                        <a href="#"><i className="social-icon">T</i></a>
                        <a href="#"><i className="social-icon">F</i></a>
                        <a href="#"><i className="social-icon">I</i></a>
                        <a href="#"><i className="social-icon">G</i></a>
                    </div>
                </div>
                
                <div className="footer-column">
                    <h4 className="footer-title">Get in Touch</h4>
                    <p className="footer-text">Moonshine St. 14/05</p>
                    <p className="footer-text">Light City. London.</p>
                    <p className="footer-text">United Kingdom</p>
                    <p className="footer-link">info@email.com</p>
                    <p className="footer-link">00 (123) 456 78 90</p>
                </div>

                <div className="footer-column">
                    <h4 className="footer-title">Learn More</h4>
                    <p className="footer-link">About Us</p>
                    <p className="footer-link">Our Story</p>
                    <p className="footer-link">Projects</p>
                    <p className="footer-link">Terms of Use</p>
                    <p className="footer-link">Privacy Policy</p>
                </div>

                <div className="footer-column footer-newsletter">
                    <h4 className="footer-title">Our Newsletter</h4>
                    <p className="footer-text">Subscribe to our newsletter to get our news & deals delivered to you.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Email Address" className="newsletter-input" />
                        <button className="newsletter-button">Join</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};


function App() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentText = ROTATING_TEXTS[currentIndex];
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % ROTATING_TEXTS.length);
        }, 3000); 
        return () => clearInterval(timer);
    }, []); 
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / totalHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    const navigationBar = (
        <header className="App">
            <img src='sandbox.png' alt='Sandbox Logo' className="logo-img"/>
            <nav>
                <ul>
                    <li>Demos</li>
                    <li>Pages</li>
                    <li>Projects</li>
                    <li>Blog</li>
                    <li>Blocks</li>
                    <li>Documentation</li>
                </ul>
            </nav>
            <a href="#contact" className="contact-btn">Contact</a>
        </header>
    );
    
    return (
        <div className="main-app-container">
            {navigationBar}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="main-title">A digital agency specializing on</h1>
                    <h1 key={currentText} className="rotating-text-wrapper">
                        <span className="rotating-text">{currentText}</span>
                    </h1>
                    <p className="description">
                        We are an award winning design agency that strongly believes in the power of creative ideas.
                    </p>
                    <button className="get-started-btn">Get Started</button>
                </div>
                <img 
                    src='image.png ' 
                    alt='Agency Illustration'
                    className="hero-illustration"
                    onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = "https://placehold.co/600x400/f0f7ff/1526da?text=Agency+Illustration";
                    }}
                />
            </section>
            <section className="services-section">
                <div className="services-overlay"></div> 
                <div className="services-content-wrapper">
                    <p className="section-subtitle">WHAT WE DO?</p>
                    <h2 className="section-title">The service we offer is specifically designed to meet your needs.</h2>
                    
                    <div className="services-cards-grid">
                        {serviceCards.map((card, index) => (
                            <div key={index} className="service-card">
                                <img 
                                    src={card.imgUrl} 
                                    alt={card.title} 
                                    className="service-card-img" 
                                    onError={(e) => { 
                                        e.target.onerror = null; 
                                        e.target.src = `https://placehold.co/100x100/f0f7ff/1526da?text=${card.title.replace(' ', '+')}`;
                                    }}
                                />
                                <h3 className="service-card-title">{card.title}</h3>
                                <p className="service-card-description">{card.description}</p>
                                <a href="" className="service-card-link">Learn more</a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="strategy-section">
                <div className="strategy-container">
                    <div className="strategy-text-content">
                        <p className="strategy-subtitle">OUR STRATEGY</p>
                        <h2 className="strategy-main-title">Here are 3 working steps to organize our projects.</h2>
                        <p className="strategy-paragraph">
                            Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Etiam porta sem malesuada magna mollis euismod. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam quis risus eget porta ac consectetur adipiscing elit.
                        </p>
                        <p className="strategy-paragraph hidden-mobile">
                            Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam quis risus eget porta ac consectetur adipiscing elit. Nullam quis risus eget porta ac consectetur adipiscing elit.
                        </p>
                        <button className="learn-more-btn">Learn More</button>
                    </div>
                    
                    <div className="strategy-steps-list">
                        {STRATEGY_STEPS.map((step) => (
                            <div key={step.id} className="step-card">
                                <div className="step-number-wrapper">
                                    <span className="step-number">{`0${step.id}`}</span>
                                </div>
                                <div className="step-details">
                                    <h4 className="step-title">{step.title}</h4>
                                    <p className="step-description">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <WhyChooseUsSection />
            <CompanyFactsSection />
            <Footer />
            {showScrollTop && (
                <button 
                    className="scroll-to-top" 
                    onClick={scrollToTop}
                    style={{
                        background: `conic-gradient(#1526da ${scrollProgress}%, #e0e0e0 ${scrollProgress}%)`
                    }}
                >
                &uarr; 
                </button>
            )}

        </div>
    );
}

export default App;

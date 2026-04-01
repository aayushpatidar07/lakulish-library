/**
 * Home Page
 * Premium SaaS-style landing experience for Lakulish Library.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const featureCards = [
  {
    icon: '❄️',
    title: 'Smart AC & Ventilation',
    description: 'Adaptive climate control keeps the hall cool and balanced across every study block.'
  },
  {
    icon: '🪑',
    title: 'Premium Desks & Chairs',
    description: 'Ergonomic furniture with wider desk space, cable management, and charging sockets.'
  },
  {
    icon: '🤫',
    title: 'Silent Study Zones',
    description: 'Acoustically treated zones engineered for deep work and exam-focused concentration.'
  },
  {
    icon: '🤖',
    title: 'AI Chat Assistant',
    description: 'Get instant help for plans, renewals, facilities, and smart seat recommendations.'
  },
  {
    icon: '💡',
    title: 'Smart Lighting',
    description: 'Scene-based lighting modes reduce eye strain while maintaining peak productivity.'
  },
  {
    icon: '🕛',
    title: '24/7 Access',
    description: 'Late-night sessions and early starts are always supported with secure premium entry.'
  }
];

const plans = [
  {
    name: 'Basic',
    price: '₹299',
    period: '/month',
    description: 'For focused learners who need a modern and reliable study desk daily.',
    perks: ['Reserved day slots', 'Silent floor access', 'High-speed Wi-Fi', 'Standard support'],
    cta: 'Choose Basic',
    featured: false
  },
  {
    name: 'Premium',
    price: '₹699',
    period: '/month',
    description: 'For high performers who want full smart controls and the best seat availability.',
    perks: ['Everything in Basic', 'Smart fan and lighting control', 'Priority seating and alerts', '24/7 access'],
    cta: 'Go Premium',
    featured: true
  }
];

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'UPSC Aspirant',
    quote: 'The environment feels premium and calm. My daily deep-work hours doubled within two weeks.'
  },
  {
    name: 'Riya Sharma',
    role: 'CA Final Student',
    quote: 'The desk comfort, silent zones, and smart controls make it feel like a startup workspace.'
  },
  {
    name: 'Devansh Patel',
    role: 'Software Engineer',
    quote: 'The AI assistant and midnight access are game changers. This is not a regular library anymore.'
  }
];

function Home({ isAuthenticated }) {
  const [fanSpeed, setFanSpeed] = useState(72);
  const [lightsOn, setLightsOn] = useState(true);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const section = document.querySelector(hash);
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Progressive reveal for sections and cards on scroll.
    const revealItems = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((node, index) => {
      node.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const fanLabel = useMemo(() => {
    if (fanSpeed < 35) {
      return 'Quiet circulation';
    }
    if (fanSpeed < 70) {
      return 'Balanced comfort';
    }
    return 'Rapid cooling';
  }, [fanSpeed]);

  const ctaLink = isAuthenticated ? '/dashboard' : '/register';

  return (
    <div className="saas-home" id="home">
      <section className="hero-section">
        <div className="hero-aurora hero-aurora-left"></div>
        <div className="hero-aurora hero-aurora-right"></div>

        <div className="hero-shell">
          <p className="hero-kicker reveal-on-scroll">Lakulish Library - AI Powered Smart Study Space</p>
          <h1 className="reveal-on-scroll">Study in a Smarter, Premium Environment</h1>
          <p className="hero-subtext reveal-on-scroll">
            AI-powered library with smart controls, premium seating, and distraction-free zones
          </p>

          <div className="hero-actions reveal-on-scroll">
            <Link to={ctaLink} className="btn btn-primary">
              Get Started
            </Link>
            <a href="#features" className="btn btn-secondary">
              View Features
            </a>
          </div>

          <div className="hero-trust reveal-on-scroll">
            <div>
              <strong>4.9/5</strong>
              <span>Student Satisfaction</span>
            </div>
            <div>
              <strong>2,500+</strong>
              <span>Active Members</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Premium Access</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell" id="features">
        <div className="section-heading reveal-on-scroll">
          <h2>Premium Features That Actually Improve Focus</h2>
          <p>Designed to remove friction from study sessions and keep your performance consistent every day.</p>
        </div>

        <div className="features-grid">
          {featureCards.map((card) => (
            <article key={card.title} className="feature-card reveal-on-scroll">
              <div className="feature-icon" aria-hidden="true">
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell control-shell" id="smart-control">
        <div className="control-copy reveal-on-scroll">
          <p className="section-label">Smart Control Demo</p>
          <h2>Personalize Your Seat Environment in Real Time</h2>
          <p className="control-note">
            Control your environment directly from your seat (Premium users only)
          </p>
          <p>
            Instantly tune airflow and lighting based on your session intensity. No staff calls, no friction,
            no interruptions.
          </p>
        </div>

        <div className="control-demo reveal-on-scroll">
          <div className="demo-header">
            <span className="signal-dot"></span>
            <p>Seat Console A-14</p>
          </div>

          <div className="demo-widget">
            <label htmlFor="fan-speed">Fan Speed</label>
            <input
              id="fan-speed"
              type="range"
              min="0"
              max="100"
              value={fanSpeed}
              onChange={(event) => setFanSpeed(Number(event.target.value))}
            />
            <div className="widget-meta">
              <span>{fanSpeed}%</span>
              <span>{fanLabel}</span>
            </div>
          </div>

          <div className="demo-widget">
            <div className="widget-row">
              <label htmlFor="light-toggle">Study Lights</label>
              <button
                id="light-toggle"
                type="button"
                className={`light-toggle ${lightsOn ? 'active' : ''}`}
                onClick={() => setLightsOn((prev) => !prev)}
              >
                <span>{lightsOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>
            <p className="light-caption">{lightsOn ? 'Bright focus mode enabled' : 'Low-glare quiet mode enabled'}</p>
          </div>
        </div>
      </section>

      <section className="section-shell" id="plans">
        <div className="section-heading reveal-on-scroll">
          <h2>Membership Plans</h2>
          <p>Simple pricing. Serious value. Pick your plan and upgrade whenever you want.</p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <article key={plan.name} className={`membership-card reveal-on-scroll ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <span className="plan-badge">Most Popular</span>}
              <h3>{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>

              <div className="plan-price-row">
                <span className="plan-price">{plan.price}</span>
                <span className="plan-period">{plan.period}</span>
              </div>

              <ul>
                {plan.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>

              <Link to="/plans" className="btn btn-primary">
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell testimonials-shell" id="testimonials">
        <div className="section-heading reveal-on-scroll">
          <h2>Trusted by Serious Students</h2>
          <p>High-performing learners choose Lakulish for focus, comfort, and consistency.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card reveal-on-scroll">
              <p className="stars" aria-label="5 star rating">
                ★★★★★
              </p>
              <p className="quote">"{testimonial.quote}"</p>
              <p className="reviewer">{testimonial.name}</p>
              <p className="reviewer-role">{testimonial.role}</p>
            </article>
          ))}
        </div>

        <div className="review-summary reveal-on-scroll">
          <strong>4.9 average rating</strong>
          <span>from 1,200+ student reviews</span>
        </div>
      </section>
    </div>
  );
}

export default Home;

import { useState, useEffect, useRef } from 'react';
import ProjectCard from './assets/components/ProjectCard';
// CORREÇÃO: caminho correto da imagem (ajuste conforme sua pasta)
import perfilImg from './assets/perfil.jpeg';
import './index.css';

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });
  const [formFeedback, setFormFeedback] = useState({ message: '', type: '' });

  const menuToggleRef = useRef(null);
  const navLinksRef = useRef(null);

  // CORREÇÃO: usa 'name' em vez de 'id' para evitar dependência frágil
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nome, email, mensagem } = formData;

    if (!nome || !email || !mensagem) {
      setFormFeedback({ message: '❌ Por favor, preencha todos os campos.', type: 'error' });
      setTimeout(() => setFormFeedback({ message: '', type: '' }), 3000);
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setFormFeedback({ message: '📧 Por favor, insira um e-mail válido.', type: 'error' });
      setTimeout(() => setFormFeedback({ message: '', type: '' }), 3000);
      return;
    }

    setFormFeedback({ message: '✨ Mensagem enviada com sucesso! Em breve retornarei o contato. ✨', type: 'success' });
    setFormData({ nome: '', email: '', mensagem: '' });
    setTimeout(() => setFormFeedback({ message: '', type: '' }), 4000);
  };

  useEffect(() => {
    const menuToggle = menuToggleRef.current;
    const navLinks = navLinksRef.current;

    const toggleMenu = () => {
      if (!navLinks || !menuToggle) return;
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    };

    const closeMenuOnLinkClick = () => {
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    };

    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', toggleMenu);
      const links = navLinks.querySelectorAll('a');
      links.forEach(link => link.addEventListener('click', closeMenuOnLinkClick));
    }

    // Scroll reveal
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => observer.observe(el));

    const handleHeaderShadow = () => {
      const header = document.querySelector('header');
      if (header) {
        header.style.boxShadow = window.scrollY > 20 ? '0 8px 20px rgba(0,0,0,0.3)' : 'none';
      }
    };
    window.addEventListener('scroll', handleHeaderShadow);

    const handleSmoothScroll = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    document.addEventListener('click', handleSmoothScroll);

    const handleResize = () => {
      if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (menuToggle && navLinks) {
        menuToggle.removeEventListener('click', toggleMenu);
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => link.removeEventListener('click', closeMenuOnLinkClick));
      }
      observer.disconnect();
      window.removeEventListener('scroll', handleHeaderShadow);
      document.removeEventListener('click', handleSmoothScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "Em Produção",
      description: "Site em Teste",
      image: perfilImg,
      githubUrl: "https://github.com/conceocaom123-jpg?tab=repositories"
    }
  ];

  return (
    <>
      <header>
        <nav>
          <div className="logo">Portifolio<span></span></div>
          <button className="menu-toggle" ref={menuToggleRef} aria-label="Menu">
            <i className="fas fa-bars"></i>
          </button>
          <ul className="nav-links" ref={navLinksRef}>
            <li><a href="#home">Home</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="perfil-container">
            <img
              src={perfilImg}
              alt="Conceição Absolon - Desenvolvedora"
              className="foto-perfil"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/400x400/1e293b/38bdf8?text=Conceição+Absolon';
              }}
            />
          </div>
          <h1>Olá, eu sou <span>Conceição Absolon</span></h1>
          <p>Desenvolvedora em formação</p>
          <a href="#projetos" className="btn">Ver Meus Projetos</a>
        </section>

        <section id="sobre" className="reveal">
          <h2>Sobre Mim</h2>
          <div className="sobre-conteudo">
            <p>
              {/* COLE AQUI O TEXTO ORIGINAL COMPLETO (sem resumos) */}
              Eu me chamo Conceição Absolon da Silva Filha de Raimundo Absolon da Silva e Antônia Pereira do Nascimento, tenho 33 anos...
              (coloque todo o restante)
            </p>
          </div>
        </section>

        <section id="projetos" className="reveal">
          <h2>Meus Projetos</h2>
          <div className="grid-projetos">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="contato" className="reveal">
          <h2>Contato</h2>
          <div className="contato-container">
            <div className="contato-info">
              <p>Vamos trabalhar juntos ou trocar uma ideia? <i className="fas fa-smile-wink"></i></p>
              <div className="metodos">
                <a href="https://wa.me/558698327364" target="_blank" rel="noopener noreferrer" className="link-social">
                  <i className="fab fa-whatsapp"></i> WhatsApp: +55 86 9832-7364
                </a>
                <a href="mailto:conceocaom123@gmail.com" className="link-social">
                  <i className="far fa-envelope"></i> conceocaom123@gmail.com
                </a>
                <p><i className="fas fa-map-marker-alt"></i> 📍 Barro Duro, Piauí - Brasil</p>
              </div>
            </div>
            <form className="contato-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="nome"
                placeholder="Seu nome completo"
                value={formData.nome}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Seu melhor e-mail"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <textarea
                name="mensagem"
                placeholder="Sua mensagem... Vamos criar algo incrível juntos?"
                rows="4"
                value={formData.mensagem}
                onChange={handleInputChange}
                required
              ></textarea>
              <button type="submit" className="btn">Enviar Mensagem <i className="fas fa-paper-plane"></i></button>
              {formFeedback.message && (
                <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: formFeedback.type === 'error' ? '#f87171' : '#4ade80' }}>
                  {formFeedback.message}
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 - Conceição Absolon da Silva</p>
      </footer>
    </>
  );
}

export default App;
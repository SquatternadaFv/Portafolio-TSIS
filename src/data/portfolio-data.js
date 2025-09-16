// Portfolio data configuration
export const portfolioData = {
    nombre: 'Eduardo Rodríguez',
    titulo: 'Desarrollador Web Full-Stack',
    
    navItems: [
        { title: 'Inicio', link: '#' },
        { title: 'Sobre Mí', link: '#sobre-mi' },
        { title: 'Proyectos', link: '#proyectos' },
        { title: 'Contacto', link: '#contacto' }
    ],
    
    tecnologias: [
        'Vue.js', 
        'TypeScript', 
        'Tailwind CSS', 
        'React', 
        'Node.js', 
        'JavaScript', 
        'HTML', 
        'CSS', 
        'Git', 
        'Github',
        'GitLab',
        'SQL',
        'PostegreSQL',
        'PeopleSoft',
        'PeopleCode',
        'PeopleTools',
        'Oracle DB',

    ],
    
    habilidades: [
        { nombre: 'Vue.js', nivel: 90 },
        { nombre: 'TypeScript', nivel: 85 },
        { nombre: 'React', nivel: 75 },
        { nombre: 'Tailwind CSS', nivel: 95 },
        { nombre: 'Node.js', nivel: 70 }
    ],
    
    proyectos: [
        {
            titulo: 'Módulo de créditos complementarios en el SIM',
            descripcion: 'Desarrollo de un módulo para gestionar créditos complementarios en el sistema de información modular del Instituto tecnológico de Morelia.',
            tecnologias: ['Laravel', 'PostgreSQL', 'Nodes.js'],
            imagen: 'src/images/SIM.jpg',
            demo: '#',
            codigo: '#'
        },
        {
            titulo: 'SyncTeam',
            descripcion: 'Sistema de gestión y creación de tickets para equipos de creativos',
            tecnologias: ['Vue.js', 'Vuetifty', 'Node.js',],
            imagen: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1039&q=80',
            demo: '#',
            codigo: '#'
        },
        {
            titulo: 'Aleveau',
            descripcion: 'Página Web de perfumería nicho.',
            tecnologias: ['js', 'css', 'html', 'SQL', 'PHP'],
            imagen: 'src/images/aleveau.jpg',
            demo: '#',
            codigo: '#'
        }
    ],
    
    redesSociales: [
        { nombre: 'GitHub', icono: 'fab fa-github', url: 'https://github.com/SquatternadaFv' },
        { nombre: 'LinkedIn', icono: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/eduardo-osvaldo-rodr%C3%ADguez-guti%C3%A9rrez-b1b4bb369' },
        { nombre: 'Twitter', icono: 'fab fa-twitter', url: 'https://x.com/Squatternada7' },
        { nombre: 'Instagram', icono: 'fab fa-instagram', url: 'https://www.instagram.com/eduardito.kitkat' }
    ],
    
    contactInfo: {
        email: 'cocreuslevi123@gmail.com',
        telefono: '+52 (433) 372-3548',
        ubicacion: 'Morelia, Michoacán'
    }
};
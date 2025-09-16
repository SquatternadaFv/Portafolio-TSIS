// Data configuration
import { portfolioData } from './data/portfolio-data.js';
import { initAnimations } from './utils/animations.js';
import { initNavigation } from './utils/navigation.js';
import { initForms } from './utils/forms.js';

// Vue.js setup
const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        // Reactive data
        const nombre = ref(portfolioData.nombre);
        const titulo = ref(portfolioData.titulo);
        const navItems = ref(portfolioData.navItems);
        const tecnologias = ref(portfolioData.tecnologias);
        const habilidades = ref(portfolioData.habilidades);
        const proyectos = ref(portfolioData.proyectos);
        const redesSociales = ref(portfolioData.redesSociales);

        // Form fields
        const email = ref('');
        const mensaje = ref('');

        // Lifecycle hook
        onMounted(() => {
            // Initialize all modules
            initAnimations();
            initNavigation();
            initForms();

            // Initialize skill bars animation
            setTimeout(() => {
                const skillBars = document.querySelectorAll('.skill-bar');
                skillBars.forEach(bar => {
                    const percentage = bar.parentElement.previousElementSibling.lastChild.textContent;
                    bar.style.width = percentage;
                });
            }, 500);
        });

        // Enviar correo usando mailto:
        function enviarCorreo() {
            if (!nombre.value || !email.value || !mensaje.value) {
                alert('Por favor completa todos los campos.');
                return;
            }

            const asunto = encodeURIComponent('Nuevo mensaje desde tu portafolio');
            const cuerpo = encodeURIComponent(
                `Nombre: ${nombre.value}\nEmail: ${email.value}\n\nMensaje:\n${mensaje.value}`
            );

            window.location.href = `mailto:cocreuslevi123@gmail.com?subject=${asunto}&body=${cuerpo}`;

            // Limpiar campos después de enviar
            nombre.value = '';
            email.value = '';
            mensaje.value = '';
        }

        return {
            nombre,
            titulo,
            navItems,
            tecnologias,
            habilidades,
            proyectos,
            redesSociales,
            email,
            mensaje,
            enviarCorreo
        };
    }
}).mount('#app');

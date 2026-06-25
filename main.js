 const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-magic-dark', 'shadow-md', 'py-4');
                navbar.classList.remove('bg-transparent', 'py-2');
            } else {
                navbar.classList.remove('bg-magic-dark', 'shadow-md', 'py-4');
                navbar.classList.add('bg-transparent', 'py-2');
            }
        });

        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');

        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        document.querySelectorAll('#mobile-menu a, #mobile-menu button').forEach(link => {
            link.addEventListener('click', () => menu.classList.add('hidden'));
        });

        const carousel = document.getElementById('carousel');
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');

        function getScrollAmount() { return carousel.firstElementChild.offsetWidth + 24; }

        btnNext.addEventListener('click', () => carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }));
        btnPrev.addEventListener('click', () => carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }));

        const carouselMenu = document.getElementById('carousel-menu');
        const btnPrevMenu = document.getElementById('btn-prev-menu');
        const btnNextMenu = document.getElementById('btn-next-menu');

        function getScrollAmountMenu() { return carouselMenu.firstElementChild.offsetWidth + 24; }

        if(btnNextMenu && carouselMenu) {
            btnNextMenu.addEventListener('click', () => carouselMenu.scrollBy({ left: getScrollAmountMenu(), behavior: 'smooth' }));
            btnPrevMenu.addEventListener('click', () => carouselMenu.scrollBy({ left: -getScrollAmountMenu(), behavior: 'smooth' }));
        }

        const modal = document.getElementById('reserva-modal');
        const modalContent = document.getElementById('modal-content');

        function openModal() {
            document.getElementById('res-fecha').valueAsDate = new Date();
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                modalContent.classList.remove('scale-95');
                modalContent.classList.add('scale-100');
            }, 10);
        }

        function closeModal() {
            modal.classList.add('opacity-0');
            modalContent.classList.remove('scale-100');
            modalContent.classList.add('scale-95');
            setTimeout(() => modal.classList.add('hidden'), 300);
        }

        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

        function enviarReserva(e) {
            e.preventDefault();
            const nombre = document.getElementById('res-nombre').value;
            const fecha = document.getElementById('res-fecha').value;
            const hora = document.getElementById('res-hora').value;
            const personas = document.getElementById('res-personas').value;
            
            const fechaObj = new Date(fecha + 'T00:00:00');
            const fechaFormateada = fechaObj.toLocaleDateString('es-AR');

            const mensaje = `¡Hola! Me gustaría hacer una reserva en el Gran Comedor.%0A%0A*Datos de reserva:*%0A🧙‍♂️ Nombre: ${nombre}%0A📅 Fecha: ${fechaFormateada}%0A⏰ Hora: ${hora}%0A👥 Cantidad: ${personas}%0A%0A¿Me confirman si hay disponibilidad? ¡Travesura realizada!`;
            
            const numeroResto = "5491100000000"; 
            window.open(`https://wa.me/${numeroResto}?text=${mensaje}`, '_blank');
            closeModal();
        }
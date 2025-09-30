const boton = document.getElementById('boton');
const menu = document.getElementById('menu');
const menus = document.querySelector(".menus");
const cierre = document.getElementById('cierre');


boton.addEventListener('click', function() {
   menu.classList.toggle('menuvisible');
   boton.classList.toggle('menuvisible');
});

cierre.addEventListener('click', function() {
   menu.classList.toggle('menuvisible');
   boton.classList.toggle('menuvisible');
});

    
    // POP-UP
    const modal = document.getElementById('miModal');
    const botonCerrarModal = document.querySelector('#miModal .cerrar-btn');

    if (modal && botonCerrarModal) {
        
        const cerrarModal = () => {
            modal.style.display = 'none';
        };
        
        botonCerrarModal.addEventListener('click', cerrarModal);

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                cerrarModal();
            }
        });
        window.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && modal.style.display === 'flex') {
                cerrarModal();
            }
        });

        const mostrarModal = () => {
            modal.style.display = 'flex';
            sessionStorage.setItem('modalMostrado', 'true');
        };

        if (sessionStorage.getItem('modalMostrado') !== 'true') {
            setTimeout(mostrarModal, 3000);
        }
    }






    document.addEventListener('DOMContentLoaded', function() {
    

    const botonesInfo = document.querySelectorAll('.boton-informacion');
    const modal = document.getElementById('modal-informacion');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDetalles = document.getElementById('modal-detalles');
    const cerrarModal = document.querySelector('.cerrar-modal');

    
    if (!modal || !cerrarModal) {
        console.error("Error crítico: No se encontró el modal o el botón de cerrar. Revisa tu HTML.");
        return;
    }

    
    botonesInfo.forEach(function(boton) {
        boton.addEventListener('click', function(event) {
            event.preventDefault(); 

            const producto = this.closest('.producto');
            const nombreProducto = producto.dataset.producto;

            const info = getInfoProducto(nombreProducto);

            
            modalTitulo.textContent = info.titulo;
            modalDetalles.innerHTML = info.detalles;

            
            modal.style.display = "block";
        });
    });

    
    function cerrar() {
        modal.style.display = "none";
    }

    
    cerrarModal.addEventListener('click', cerrar);

    
    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            cerrar();
        }
    });

  
    function getInfoProducto(id) {
        switch (id) {
            case 'geldelimpieza':
                return {
                    titulo: 'Gel de Limpieza Neutrogena',
                    detalles: '<p>Gel limpiador purificante para pieles mixtas a grasas. Ayuda a eliminar impurezas, destapar poros y controlar el brillo sin resecar la piel.</p><strong>Uso:</strong> Aplicar sobre el rostro húmedo, masajear y enjuagar.'
                };
            case 'geldelimpieza2':
                return {
                    titulo: 'Gel de Limpieza Garnier Pure Active',
                    detalles: '<p>Enriquecido con extractos de Eucalipto, Zinc y Ácido Salicílico, este gel limpia intensamente, reduce imperfecciones y previene su reaparición.</p><strong>Ideal para:</strong> Pieles con tendencia acneica.'
                };
            case 'serum':
                return {
                    titulo: 'Serum Hyalu B5 La Roche-Posay',
                    detalles: '<p>Un serum anti-arrugas único que repara la barrera de la piel, rellena e hidrata gracias a su fórmula con Ácido Hialurónico y Vitamina B5.</p><strong>Beneficios:</strong> Piel más elástica y visiblemente más lisa.'
                };
            case 'serum2':
                return {
                    titulo: 'Serum Vitamina C Garnier',
                    detalles: '<p>Potente serum antioxidante con alta concentración de Vitamina C. Aporta luminosidad al rostro, reduce manchas oscuras y unifica el tono de la piel.</p><strong>Resultados:</strong> Piel más radiante en pocos días.'
                };
            case 'cremaneutrogena':
                return {
                    titulo: 'Crema Hidratante Neutrogena Hydro Boost',
                    detalles: '<p>Crema-gel con una innovadora textura ligera y el poder de hidratación continua del ácido hialurónico. Mantiene la piel hidratada por 48 horas.</p><strong>Textura:</strong> Ligera, no grasa y de rápida absorción.'
                };
            case 'crema2':
                return {
                    titulo: 'Crema Hidratante La Roche-Posay Effaclar Mat',
                    detalles: '<p>Hidratante sebo-reguladora que combate el brillo y reduce el tamaño de los poros. Ideal como base de maquillaje para pieles grasas.</p><strong>Acabado:</strong> Matificante y duradero.'
                };
            case 'protectorsolar':
                return {
                    titulo: 'Protector Solar L\'Oréal UV Defender',
                    detalles: '<p>Protección solar diaria con FPS 50+ y ácido hialurónico. Previene el envejecimiento prematuro, las manchas solares y las líneas de expresión.</p><strong>Ventaja:</strong> Resiste al agua y al sudor.'
                };
            case 'protectorsolar2':
                return {
                    titulo: 'Fotoprotector ISDIN Fusion Water',
                    detalles: '<p>Fotoprotector facial de fase acuosa y textura ultraligera. Ofrece alta protección UV, hidratación intensa y absorción inmediata. No irrita los ojos.</p><strong>Perfecto para:</strong> Uso diario y actividades al aire libre.'
                };
            case 'contornodeojos': 
                return {
                    titulo: 'Contorno de Ojos Revitalift',
                    detalles: '<p>Tratamiento para el contorno de ojos con Pro-Retinol y Cafeína. Combate eficazmente las arrugas, reduce las bolsas y reafirma la piel de la zona ocular.</p><strong>Aplicación:</strong> Mañana y noche con suaves toques.'
                };
        }
    }
});

    

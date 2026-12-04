        const botones = document.querySelectorAll('.button-interactivo')
       
        botones.forEach(botones=> {
        botones.addEventListener("click", function() {
           botones.textContent = "¡Gracias por hacer clic!"
           botones.style.cursor = "not-allowed"
           botones.disabled = true
           botones.classList.add("is-active")
        });
        });

         const filtro = document.querySelector('#filtro-proyectos');
         const proyectos = document.querySelectorAll('.proyecto');

         filtro.addEventListener('change', (e) => {
         console.log(e.target.value);
          
            const seleccionado = e.target.value;
            proyectos.forEach((proyecto) => {
            console.log(proyecto.dataset.categoria);
            });
         
         });
         
        fetch('data.json')
        .then(response => response.json())
        .then(data => {
         const proyectosContainer = document.querySelector('#proyectos'); 
         console.log(proyectosContainer);
        
         data.forEach((proyecto) => {
            const tarjeta=document.createElement('article');
            tarjeta.textContent=proyecto.titulo;
            proyectosContainer.appendChild(tarjeta);

            const descripcion=document.createElement('p');
            descripcion.textContent=proyecto.descripcion;
            tarjeta.appendChild(descripcion);

            const stack=document.createElement('p');
            stack.textContent=proyecto.stack;
            tarjeta.appendChild(stack);
        })

        })

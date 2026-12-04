        const botones = document.querySelectorAll('.button-interactivo')
       
        botones.forEach(botones=> {
        botones.addEventListener("click", function() {
           botones.textContent = "¡Gracias por hacer clic!"
           botones.style.cursor = "not-allowed"
           botones.disabled = true
           botones.classList.add("is-active")
        });
        });
         
        fetch('data.json')
        .then(response => response.json())
        .then(data => {
         const proyectosContainer=document.querySelector('#proyectos');
           data.forEach((proyecto) => {
            const tarjeta=document.createElement('article');
            
            tarjeta.dataset.stack = proyecto.stack.toLowerCase(); // minúsculas

            tarjeta.classList.add('proyecto');
            tarjeta.textContent=proyecto.titulo;
            proyectosContainer.appendChild(tarjeta);

            const descripcion=document.createElement('p');
            descripcion.textContent=proyecto.descripcion;
            tarjeta.appendChild(descripcion);

            const stack=document.createElement('p');
            stack.textContent=proyecto.stack;
            tarjeta.appendChild(stack);

        })

         const filtro=document.querySelector('#filtro-proyectos');
         const proyectos=document.querySelectorAll('.proyecto');
         filtro.addEventListener('change', (e) => {
            const seleccionado=e.target.value;
            proyectos.forEach((tarjeta) => {
               tarjeta.hidden = seleccionado !== "" && tarjeta.dataset.stack !== seleccionado;
            });
        });
      });

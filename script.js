        const botones = document.querySelectorAll('.button-interactivo')
       
        botones.forEach(botones=> {
        botones.addEventListener("click", function() {
           botones.textContent = "¡Gracias por hacer clic!"
           botones.style.cursor = "not-allowed"
           botones.disabled = true
           botones.classList.add("is-active")
        });
        });


        const searchForm= document.querySelector(".search-form")
        searchInput.addEventListener("input", function(event) {
         event.preventDefault()
         console.log("input", event.target.value)
        })

        const filtro = document.querySelector("#filtro-proyectos");
         const proyectos = document.querySelectorAll(".proyecto");

         if (filtro) {
         filtro.addEventListener("change", (event) => {
            const seleccionado = event.target.value;

            proyectos.forEach((proyecto) => {
               const categoria = proyecto.dataset.categoria;
               proyecto.hidden = !(seleccionado === "" || seleccionado === categoria);
            });
         });
         }
//WEB COMPONENTS
class dalioxcv extends HTMLElement {
    constructor() {
        super(); //se llama al HTML element 
        this.attachShadow({mode: 'open'}); //se crea un shadow DOM para encapsular el componente y evitar conflictos de estilos
    }

    render() {
        this.shadowRoot.innerHTML=`
        <img
            src="https://github.com/daliox77.png"
            alt="daliox"
            class="avatar"
            style="width: 70px; height: 70px; border-radius: 100%;"
            align="right"
        />
        `;
    }
        connectedCallback() {
            this.render();
        }
}
customElements.define('daliox-cv', dalioxcv); //se agrega la clase al HTML element pero igual respetamos el js

import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../styles/index.css';

const App = () => {
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleMenu = () => {
        setMenuAbierto(!menuAbierto);
    };

    const cerrarMenu = () => {
        setMenuAbierto(false);
    };

    return (
        <div className="aplicacion">
            <nav className="navegacion">
                <div className="contenedor-nav">
                    <div className="logo">Start Bootstrap</div>
                    <button className="boton-menu" onClick={toggleMenu} aria-label="Abrir menú de navegación">
                        ☰
                    </button>
                    <div className={`menu ${menuAbierto ? 'active' : ''}`}>
                        <a href="#" onClick={cerrarMenu}>Home</a>
                        <a href="#" onClick={cerrarMenu}>About</a>
                        <a href="#" onClick={cerrarMenu}>Services</a>
                        <a href="#" onClick={cerrarMenu}>Contact</a>
                    </div>
                </div>
            </nav>

            <main className="seccion-principal">
                <div className="contenedor">
                    <h1 className="titulo-principal">A Warm Welcome!</h1>
                    <p className="texto-principal">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, in quo sunt possimus non incidunt odit vero aliquid similique quaerat nam nobis illo aspernatur vitae fugiat numquam repellat.
                    </p>
                    <button className="boton-principal">Call to action!</button>
                </div>
            </main>

            <section className="seccion-tarjetas">
                <div className="contenedor-tarjetas">
                    <div className="tarjeta">
                        <div className="imagen-tarjeta"></div>
                        <div className="contenido-tarjeta">
                            <h3>Card title</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.</p>
                        </div>
                        <div className="pie-tarjeta">
                            <button className="boton-tarjeta">Find Out More!</button>
                        </div>
                    </div>

                    <div className="tarjeta">
                        <div className="imagen-tarjeta"></div>
                        <div className="contenido-tarjeta">
                            <h3>Card title</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.</p>
                        </div>
                        <div className="pie-tarjeta">
                            <button className="boton-tarjeta">Find Out More!</button>
                        </div>
                    </div>

                    <div className="tarjeta">
                        <div className="imagen-tarjeta"></div>
                        <div className="contenido-tarjeta">
                            <h3>Card title</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.</p>
                        </div>
                        <div className="pie-tarjeta">
                            <button className="boton-tarjeta">Find Out More!</button>
                        </div>
                    </div>

                    <div className="tarjeta">
                        <div className="imagen-tarjeta"></div>
                        <div className="contenido-tarjeta">
                            <h3>Card title</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.</p>
                        </div>
                        <div className="pie-tarjeta">
                            <button className="boton-tarjeta">Find Out More!</button>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="pie-pagina">
                <div className="contenedor-pie">
                    <p className="texto-pie">Copyright Cindy Tammelin Website 2026</p>
                </div>
            </footer>
        </div>
    );
};

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
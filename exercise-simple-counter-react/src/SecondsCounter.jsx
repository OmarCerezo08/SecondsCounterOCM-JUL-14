import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';

function SecondsCounter({ initialSeconds = 0, countdown = false, alertAt = null }) {
    // Estados para el tiempo actual y para saber si está corriendo o pausado
    const [seconds, setSeconds] = useState(initialSeconds);
    const [isActive, setIsActive] = useState(true);
    
    // Almacena una referencia para saber si la alerta ya se disparó y evitar bucles
    const alertTriggered = useRef(false);

    useEffect(() => {
        let interval = null;

        if (isActive) {
            interval = setInterval(() => {
                setSeconds((prevSeconds) => {
                    // Lógica para cuenta regresiva o normal
                    if (countdown) {
                        return prevSeconds > 0 ? prevSeconds - 1 : 0;
                    } else {
                        return prevSeconds + 1;
                    }
                });
            }, 1000);
        } else {
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [isActive, countdown]);

    // EFECTO BONUS: Alerta cuando se llega a un tiempo específico
    useEffect(() => {
        if (alertAt !== null && seconds === alertAt && !alertTriggered.current) {
            alert(`¡Se ha alcanzado el tiempo configurado de ${alertAt} segundos!`);
            alertTriggered.current = true; // Marca como disparada
        }
        // Resetea la marca de la alerta si el usuario cambia el tiempo manualmente
        if (seconds !== alertAt) {
            alertTriggered.current = false;
        }
    }, [seconds, alertAt]);

    // Funciones de control de los botones
    const handleStop = () => setIsActive(false);
    const handleResume = () => setIsActive(true);
    const handleReset = () => {
        setSeconds(initialSeconds);
        alertTriggered.current = false;
    };

    // Formateo de los 6 dígitos
    const digits = String(seconds).padStart(6, '0');

    return (
        <div className="counter-wrapper">
            {/* Contenedor del contador */}
            <div className="counter-container">
                <div className="digit-box clock-box">
                    <FontAwesomeIcon icon={faClock} />
                </div>
                <div className="digit-box">{digits[0]}</div>
                <div className="digit-box">{digits[1]}</div>
                <div className="digit-box">{digits[2]}</div>
                <div className="digit-box">{digits[3]}</div>
                <div className="digit-box">{digits[4]}</div>
                <div className="digit-box">{digits[5]}</div>
            </div>

            {/* BOTONES BONUS: Controles del usuario */}
            <div className="controls-container">
                <button className="btn-control stop" onClick={handleStop}>Parar</button>
                <button className="btn-control resume" onClick={handleResume}>Resumir</button>
                <button className="btn-control reset" onClick={handleReset}>Reiniciar</button>
            </div>
        </div>
    );
}

export default SecondsCounter;

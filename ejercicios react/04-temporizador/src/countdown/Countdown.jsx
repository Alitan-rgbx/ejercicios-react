import { useEffect, useState } from 'react';

function Countdown() {

    let[targetSeconds, setTargetSeconds]= useState(null);
    let[elapsedSeconds, setElapsedSeconds]= useState(0);

    useEffect(
        function() {
            if(targetSeconds == null) return;
            //targetSeconds tiene un valor
            setElapsedSeconds(0)

            let interval = setInterval(function() {
                setElapsedSeconds((elapsedSeconds)=> elapsedSeconds + 1);
            }, 1000);

            return() =>{
                clearInterval(interval)
            };
        }, [targetSeconds]
    );

    function parseform(ev) {
        ev.preventDefault();
        let seconds = ev.target.seconds.value;
        //console.log(seconds);
        setTargetSeconds(seconds);
    }


    if(elapsedSeconds >= targetSeconds && targetSeconds != null) {
        return(
            <>
            <p>termino el conteo</p>
            <button onClick ={() =>setTargetSeconds(null)}>reiniciar </button>
            </>
        )
    }

    if (targetSeconds != null) {
        return <p>faltan {targetSeconds - elapsedSeconds} segundos</p>
    }
    return (
        <>
        <p>¿Cuantos segundos quiere contar?</p>
        <form action="#" onSubmit={ (ev) => parseform(ev)}>
            <input type="number" name="seconds"/>
            <button>Iniciar</button>
            </form>
            </>
    )
}
export default Countdown
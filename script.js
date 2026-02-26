function clickButton(){
    const respuestas = [
        "Borrar la cuenta",
        "Decir 33 a las 10:33",
        "Dormir minimo 12hrs",
        "Nada",
        "Trabajar en los 33 proyectos que tenemos",
        "Morder a la persona más cercana",
        "Juega un clash",
        "Come tacos en Martes de tacos",
        "Crea la cuenta",
        "Apaga la vela",
        "Lo siento, Wilson",
    ];

    const numeroAleatorio = Math.floor(Math.random()*respuestas.length);
    document.getElementById("respuesta").textContent=respuestas[numeroAleatorio];
}

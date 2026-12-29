// La clase que se ve en la demo (deuda OV): un plan real de cuarto básico, con estudiantes inventados.
// Una diapositiva '@grupos' muestra los grupos de trabajo de la clase.
// Nunca van aquí nombres reales de estudiantes ni del colegio.
window.CLASE = {
    curso: '4️⃣ Cuarto', fecha: 'Lunes 23 de noviembre',
    nota: 'La semana pasada repasamos los puntos clave para cada instrumento, pero se olvidaron de ello luego en el ensayo.\nPara hoy: quiero partir sin recordar nada y que ocurran los errores, para luego pedirles que opinen sobre cómo está saliendo y sobre eso recordar los puntos clave.',
    actividades: [
        {
            id: 'inicio', titulo: 'Inicio',
            texto: 'OA: fortalecer práctica de ensayo: formación por bloques de instrumentos, y silencio a la orden del profesor',
            diapos: [
                '# MÚSICA\nLUNES, 23 DE NOVIEMBRE\n$BUENAS TARDES CHIC@S!$',
                'PREGUNTA:\n¿Qué hemos estado haciendo en las últimas clases de música?\n🦕',
                'RESPUESTA:\nMontando "El Dinosaurio Anacleto" (de 31 Minutos)',
                '¿Cómo nos formamos cuando ensayamos?',
                'RESPUESTA:\n- Por instrumentos. Todos los cantantes juntos, todos los cajones juntos, etc.\n- $El grupo de los ukeleles va al lado del grupo de los metalófonos.',
                '$ ES IMPORTANTE\n- El silencio cuando el profe lo pide\n- Entender que el profe puede estar revisando algún detalle con otro grupo, %y aunque no sea el mío, igual tengo que atender'
            ]
        },
        {
            id: 'montaje1', titulo: 'Montaje 1',
            texto: 'OA: que estudiantes logren reflexionar sobre la interpretación, determinen problemas a mejorar, y propongan estrategias para lograrlo\n- tocar sin recordar nada y que ocurran los errores\n- pedirles que opinen sobre cómo está saliendo y sobre eso recordar los puntos clave',
            diapos: [
                '@grupos',
                '¿Cómo salió?\n$Levanta la mano para pedir la palabra.',
                '- ¿Qué cosas podríamos mejorar?\n- ¿Cómo podríamos mejorar eso?'
            ]
        },
        {
            id: 'cantar', titulo: 'Cantantes',
            texto: 'OA: que cantantes suban la voz (tonalmente) en la parte de la estrofa que lo exige y en los coros\n- Anticipar que la letra tiene que estar memorizada para dos semanas más',
            abre: ['letra'],
            diapos: [
                'CANTANTES:\n- Fuerza en la voz cuando la melodía sube',
                'En qué partes de la canción la melodía sube?',
                'Respuesta:\nSegunda parte de estrofa y coros'
            ]
        },
        {
            id: 'tocar', titulo: 'Instrumentos',
            texto: 'OA: que metalófonos repitan la última nota para ir al coro\nOA: cajones, repasar y aprender la entrada\n- repasar en la mesa, todo antes de los cajones\n- ojo con la velocidad',
            abre: ['metalofono', 'cajon', 'ukelele'],
            diapos: [
                '# METALÓFONOS:\n¿Cuál es la frase de la letra que sirve de aviso para nuestro cambio?',
                '# RESPUESTA:\n_"yo me convertí en figura de televisión"_',
                '$ CAJONES:\n¿Cuál es la frase que nos indica la entrada de los cajones?',
                '$ RESPUESTA:\n_"sentarme frente a un espejo para conversar"_',
                'OTRA COSA, CAJONER@S:\nRecuerden tocar %muy, muy, muy, pero muy suave',
                'UKELELE:\n¿Qué instrumento lleva la misma melodía que estamos tocando en el ukelele?',
                'RESPUESTA:\nLos metalófonos.'
            ],
            grupos: [
                ['Cantantes', ['Juanito', 'Rosita', 'Pepito', 'Carmencita']],
                ['Metalófonos', ['Pedrito', 'Anita', 'Luchito', 'Teresita']],
                ['Cajones', ['Panchito', 'Lolita', 'Manolito']],
                ['Ukeleles', ['Paulita', 'Robertito', 'Lucy']]
            ]
        },
        {
            id: 'montaje', titulo: 'Montaje 2, luego de errores',
            texto: 'OA: que se entienda que hay que mantener silencio porque estamos trabajando con otra sección\n- mostrar diapo\n- recordar que cajones tienen que tocar despacio',
            diapos: [
                '# ORDEN POR SECCIONES:\n- LOS METALÓFONOS CON LOS METALÓFONOS\n- LOS CANTANTES CON LOS CANTANTES\n- LOS CAJONES CON LOS CAJONES\n- LOS UKELELES CON LOS UKELELES\n- UKELELES AL LADO DE LOS METALÓFONOS',
                '@grupos',
                '# Montaje:\nEs el momento en el que los músicos se coordinan para tocar sus distintos instrumentos y que todo suene ordenado y armónico.'
            ]
        }
    ]
};

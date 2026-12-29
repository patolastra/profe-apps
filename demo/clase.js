// La clase que se ve en la demo (deuda OV): un plan real de cuarto básico, con estudiantes inventados.
// Nunca van aquí nombres reales de estudiantes ni del colegio.
window.CLASE = {
    curso: '4️⃣ Cuarto', fecha: 'Lunes 23 de noviembre',
    nota: 'Ya se saben la canción. Parte con cada sección por separado y deja el montaje para el final.\nNo necesitas tocar: abre cada cosa y aprieta ▶.',
    actividades: [
        {
            id: 'inicio', titulo: 'Inicio',
            diapos: [
                '# MÚSICA\nLUNES, 23 DE NOVIEMBRE\n$BUENAS TARDES CHIC@S!$',
                '$ ES IMPORTANTE\n- El silencio cuando el profe lo pide\n- Entender que el profe puede estar revisando algún detalle con otro grupo, y aunque no sea el mío, igual tengo que atender'
            ]
        },
        {
            id: 'cantar', titulo: 'Cantantes: subir la voz',
            texto: 'OA: que cantantes suban la voz cuando la melodía lo exige\n- hablar sobre subir y bajar la voz: sirenas\n- cantar la estrofa y el coro con la letra',
            abre: ['letra'],
            diapos: ['CANTANTES:\n- Fuerza en la voz cuando la melodía sube']
        },
        {
            id: 'tocar', titulo: 'Práctica por sección',
            texto: 'OA: que metalófonos repitan la última nota para ir al coro\nOA: cajones, repasar y aprender la entrada\n- repasar en la mesa, todo antes de los cajones\n- ojo con la velocidad',
            abre: ['metalofono', 'cajon', 'ukelele'],
            diapos: [
                '# METALÓFONOS:\nEn el coro los metalófonos no tocan, %¿pero cuándo dejar de tocar y cómo?',
                'CAJONES:\n- Recuerden tocar %muy, muy, muy, pero muy suave'
            ],
            grupos: [
                ['Cantantes', ['Juanito', 'Rosita', 'Pepito', 'Carmencita']],
                ['Metalófonos', ['Pedrito', 'Anita', 'Luchito', 'Teresita']],
                ['Cajones', ['Panchito', 'Lolita', 'Manolito']],
                ['Ukeleles', ['Paulita', 'Robertito', 'Lucy']]
            ]
        },
        {
            id: 'montaje', titulo: 'Montaje: Anacleto',
            texto: 'OA: que se entienda que hay que mantener silencio porque estamos trabajando con otra sección\n- mostrar diapo\n- recordar que cajones tienen que tocar despacio',
            diapos: [
                '# ORDEN POR SECCIONES:\n- LOS METALÓFONOS CON LOS METALÓFONOS\n- LOS CANTANTES CON LOS CANTANTES\n- LOS CAJONES CON LOS CAJONES',
                '# Montaje:\nEs el momento en el que los músicos se coordinan para tocar sus distintos instrumentos y que todo suene ordenado y armónico.'
            ]
        }
    ]
};

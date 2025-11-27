const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Datos GMFCS-ER por grupos de edad
const gmfcsData = {
  '0-2': {
    title: 'Antes del 2º cumpleaños',
    levels: {
      I: 'Los bebés se mueven dentro y fuera de la posición sedente y se sientan sin apoyo de las manos. Los bebés se arrastran sobre manos y rodillas, se ponen de pie y dan pasos sujetándose a los muebles. Los bebés caminan entre los 18 meses y 2 años de edad sin necesidad de ningún dispositivo de ayuda para la movilidad.',
      II: 'Los bebés mantienen la posición sedente pero pueden necesitar usar las manos como apoyo para mantener el equilibrio. Los bebés se arrastran boca abajo o se desplazan sobre manos y rodillas. Los bebés pueden ponerse de pie y dar pasos sujetándose a los muebles.',
      III: 'Los bebés mantienen la posición sedente cuando se les coloca pero a menudo necesitan apoyo del tronco. Los bebés ruedan y se arrastran hacia adelante boca abajo.',
      IV: 'Los bebés tienen control de la cabeza pero necesitan apoyo del tronco para sentarse. Los bebés pueden rodar sobre la espalda y pueden rodar de la espalda hacia un lado.',
      V: 'Las deficiencias físicas restringen el control voluntario del movimiento. Los bebés son incapaces de mantener posiciones antigravitacionales de la cabeza y el tronco en prono y sedente. Los bebés requieren ayuda del adulto para rodar.'
    }
  },
  '2-4': {
    title: 'Entre el 2º y 4º cumpleaños',
    levels: {
      I: 'Los niños se sientan en el suelo con ambas manos libres para manipular objetos. Los movimientos de transición desde sedente y hasta ponerse de pie se realizan sin ayuda del adulto. Los niños caminan como método preferido de movilidad sin necesidad de ningún dispositivo de ayuda para la movilidad.',
      II: 'Los niños se sientan en el suelo pero pueden tener dificultades con el equilibrio cuando ambas manos están libres para manipular objetos. Los movimientos de transición desde sedente se realizan arrastrándose sobre manos y rodillas y pueden requerir ayuda del adulto para ponerse de pie. Los niños caminan distancias cortas como método preferido de movilidad y pueden necesitar un dispositivo de ayuda para la movilidad para distancias más largas y superficies desiguales.',
      III: 'Los niños se sientan en el suelo a menudo en forma de "W" (sentados sobre las piernas) y pueden requerir ayuda del adulto para asumir la posición sedente. Los niños se arrastran sobre el abdomen o se desplazan sobre manos y rodillas (a menudo sin movimiento alterno de las piernas) como métodos principales de auto-movilidad. Los niños pueden ponerse de pie sobre una superficie estable cuando se les coloca en esa posición y caminar distancias cortas usando un dispositivo de ayuda para la movilidad y ayuda del adulto para dirigirse y girar.',
      IV: 'Los niños se sientan en una silla pero necesitan apoyo del tronco y/o pelvis para maximizar la función de las manos. Los niños se trasladan dentro y fuera de la posición sedente con ayuda del adulto. Los niños pueden mantener la posición de pie cuando se les coloca en un parador y pueden ser capaces de caminar distancias cortas con un caminador y ayuda del adulto.',
      V: 'Las deficiencias físicas restringen el control voluntario del movimiento y la capacidad para mantener posiciones antigravitacionales de cabeza y tronco. Toda la función motora está limitada. Las limitaciones funcionales en sedente y bipedestación no son completamente compensadas por el uso de tecnología de apoyo y dispositivos de ayuda para la movilidad.'
    }
  },
  '4-6': {
    title: 'Entre el 4º y 6º cumpleaños',
    levels: {
      I: 'Los niños se sientan en una silla, se levantan de la silla y caminan sin necesidad de apoyo de las manos. Los niños se mueven del suelo y de la silla a bipedestación sin necesidad de objetos como apoyo. Los niños caminan en espacios interiores y exteriores, y suben escaleras. Están emergiendo habilidades de correr y saltar.',
      II: 'Los niños se sientan en una silla con ambas manos libres para manipular objetos. Los niños se mueven del suelo a bipedestación y de la silla a bipedestación pero a menudo requieren una superficie estable para empujarse o impulsarse con los brazos. Los niños caminan sin necesidad de un dispositivo de ayuda para la movilidad en espacios interiores y distancias cortas en superficies planas al aire libre. Los niños suben escaleras sujetándose del pasamanos pero no pueden correr o saltar.',
      III: 'Los niños se sientan en una silla normal pero pueden necesitar apoyo pélvico o del tronco para maximizar la función de las manos. Los niños se mueven hacia dentro y fuera de la silla usando una superficie estable para empujarse con los brazos. Los niños caminan con un dispositivo de ayuda para la movilidad en superficies planas y suben escaleras con ayuda de un adulto. Los niños frecuentemente son transportados cuando viajan distancias largas o al aire libre en terrenos desiguales.',
      IV: 'Los niños se sientan en una silla pero necesitan apoyo del tronco y/o pelvis para maximizar la función de las manos. Los niños se trasladan dentro y fuera de la silla con ayuda del adulto. Los niños pueden caminar distancias cortas con un caminador y ayuda del adulto pero tienen dificultades para girar y mantener el equilibrio en superficies desiguales. Los niños son transportados en la comunidad.',
      V: 'Las deficiencias físicas restringen el control voluntario del movimiento y la capacidad para mantener posiciones antigravitacionales de cabeza y tronco. Toda la función motora está limitada. Las limitaciones funcionales en sedente y bipedestación no son completamente compensadas por el uso de tecnología de apoyo y dispositivos de ayuda para la movilidad.'
    }
  },
  '6-12': {
    title: 'Entre el 6º y 12º cumpleaños',
    levels: {
      I: 'Los niños caminan en casa, la escuela, al aire libre y en la comunidad. Los niños son capaces de caminar bordillos sin ayuda física y subir y bajar escaleras sin usar el pasamanos. Los niños realizan habilidades motoras gruesas como correr y saltar pero la velocidad, el equilibrio y la coordinación están limitados.',
      II: 'Los niños caminan en la mayoría de lugares pero pueden experimentar dificultades caminando distancias largas y manteniendo el equilibrio en terrenos desiguales, inclinaciones, áreas congestionadas o espacios confinados. Los niños pueden caminar bordillos usando apoyo físico. Los niños suben y bajan escaleras sujetándose del pasamanos o con ayuda física si no hay pasamanos. Al aire libre y en la comunidad, los niños pueden requerir un dispositivo de ayuda para la movilidad cuando viajan distancias largas.',
      III: 'Los niños caminan usando un dispositivo de ayuda para la movilidad en la mayoría de espacios interiores. Cuando están sentados, los niños pueden requerir un cinturón de seguridad para alineación pélvica y equilibrio. Las transiciones de sedente a bipedestación y del suelo requieren ayuda física de una persona o superficie de apoyo. Cuando viajan distancias largas, los niños usan alguna forma de movilidad sobre ruedas.',
      IV: 'Los niños usan métodos de movilidad que requieren ayuda física o movilidad asistida la mayor parte del tiempo. Los niños requieren asientos adaptados para el control del tronco y la pelvis y ayuda física para la mayoría de las transferencias. En casa, los niños se mueven en el piso (rodar, arrastrarse o gatear), caminan distancias cortas con ayuda física o usan movilidad asistida. Los niños pueden operar una silla de ruedas eléctrica cuando están provistos. Cuando están sentados, los niños pueden requerir un cinturón de seguridad para alineación pélvica y equilibrio.',
      V: 'Los niños son transportados en una silla de ruedas manual en todos los lugares. Los niños están limitados en su capacidad para mantener posiciones antigravitacionales de la cabeza y el tronco y controlar los movimientos de brazos y piernas. La tecnología de asistencia se usa para mejorar la alineación de la cabeza, el asiento y la bipedestación y/o para aumentar la movilidad pero las limitaciones no son completamente compensadas por el equipo.'
    }
  },
  '12-18': {
    title: 'Entre el 12º y 18º cumpleaños',
    levels: {
      I: 'Los jóvenes caminan en casa, la escuela, al aire libre y en la comunidad. Los jóvenes son capaces de subir bordillos y escaleras sin ayuda física. Los jóvenes realizan habilidades motoras gruesas como correr y saltar pero la velocidad, el equilibrio y la coordinación están limitados.',
      II: 'Los jóvenes caminan en la mayoría de lugares. Los factores ambientales (como terrenos desiguales, inclinaciones, distancias largas, demandas de tiempo, clima y aceptación por parte de pares) y preferencias personales influyen en las elecciones de movilidad. En la escuela o en el trabajo, los jóvenes pueden usar un dispositivo de ayuda para la movilidad por razones de seguridad.',
      III: 'Los jóvenes son capaces de caminar usando un dispositivo de ayuda para la movilidad. En comparación con otros grupos de edad, los jóvenes demuestran mayor variabilidad en los métodos de movilidad dependiendo de la capacidad física y factores ambientales y personales. Cuando están sentados, los jóvenes pueden requerir un cinturón de seguridad para alineación pélvica y equilibrio. Las transiciones de sedente a bipedestación y del suelo requieren ayuda física de una persona o superficie de apoyo. En la escuela, al aire libre y en la comunidad, los jóvenes pueden usar movilidad sobre ruedas cuando caminan distancias largas o al aire libre en terrenos desiguales.',
      IV: 'Los jóvenes usan movilidad sobre ruedas en la mayoría de lugares. Los jóvenes requieren asientos adaptados para el control de pelvis y tronco. La ayuda física de 1 o 2 personas es requerida para las transferencias. Los jóvenes pueden mantener el peso en las piernas para asistir en las transferencias. En espacios interiores, los jóvenes pueden caminar distancias cortas con ayuda física, usar movilidad asistida o, cuando están ubicados apropiadamente, usar una silla de ruedas manual. Los jóvenes tienen típicamente las habilidades físicas para operar una silla de ruedas eléctrica.',
      V: 'Los jóvenes son transportados en una silla de ruedas manual en todos los lugares. Los jóvenes están limitados en su capacidad para mantener posiciones antigravitacionales de la cabeza y el tronco y controlar los movimientos de brazos y piernas. La tecnología de asistencia se usa para mejorar la alineación de la cabeza, el asiento y la bipedestación y/o para aumentar la movilidad, pero las limitaciones no son completamente compensadas por el equipo.'
    }
  }
};

// Rutas
app.get('/', (req, res) => {
  res.render('index');
});

app.post('/evaluate', (req, res) => {
  const { ageGroup, answers } = req.body;
  const result = calculateGMFCS(ageGroup, answers);
  res.json(result);
});

function calculateGMFCS(ageGroup, answers) {
  // Lógica simplificada para determinar el nivel GMFCS basada en las respuestas
  const data = gmfcsData[ageGroup];
  
  // Conteo de habilidades presentes
  const yesCount = Object.values(answers).filter(answer => answer === 'yes').length;
  const totalQuestions = Object.keys(answers).length;
  const percentage = (yesCount / totalQuestions) * 100;
  
  let level;
  if (percentage >= 90) level = 'I';
  else if (percentage >= 70) level = 'II';
  else if (percentage >= 50) level = 'III';
  else if (percentage >= 25) level = 'IV';
  else level = 'V';
  
  return {
    level: level,
    description: data.levels[level],
    ageGroup: data.title
  };
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor GMFCS ejecutándose en puerto ${PORT}`);
});
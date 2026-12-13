'use strict';
const instruments=['Anemómetro','Horizonte artificial','Altímetro','Tacómetro','Indicador de rumbo','Variómetro'];
const descriptions=[
 'IAS indica la velocidad respecto al aire que muestra el instrumento, en nudos.',
 'El horizonte artificial representa la inclinación de las alas y la posición del morro respecto al horizonte.',
 'ALT indica la altitud en pies con la referencia barométrica seleccionada.',
 'RPM indica las revoluciones por minuto del motor representado.',
 'HDG indica hacia dónde apunta el morro. El norte corresponde a 000° o 360°.',
 'El VSI indica el cambio de altitud en pies por minuto. El signo positivo representa ascenso.'
];
const pad=n=>String((n+360)%360).padStart(3,'0')+'°';
const zero={ias:100,bank:0,pitch:0,alt:5000,rpm:2200,hdg:90,vs:0};
function bank(){
 const items=[];
 function add(topic,question,options,why,focus=-1,values={},hint='',touch=false){
  items.push({topic,question,options,why,focus,values:{...zero,...values},hint:hint||descriptions[focus]||'Descarta las respuestas que usan unidades o referencias distintas.',touch});
 }
 function numeric(i,question,value,unit,step,why,focus,values,hint){
  const offsets=i%2?[0,-1,1]:[0,1,2];
  add('Lectura y cálculo',question,offsets.map(d=>(value+d*step)+' '+unit),why,focus,values,hint)
 }
 for(let i=0;i<16;i++){
  const ias=60+10*i,alt=2000+500*i,rpm=1200+100*i,hdg=(i*20+10)%360,vs=(i<8?-1:1)*(1+i%8)*200;
  const bank=(i%2?-1:1)*(1+Math.floor(i/2))*5,pitch=(i%4-2)*5;
  const v={ias,alt,rpm,hdg,vs,bank,pitch},side=bank>0?'derecha':'izquierda';
  numeric(i,'¿Qué velocidad indicada marca el anemómetro?',ias,'kt',10,'La aguja IAS señala '+ias+' nudos. Cada marca pequeña representa 5 kt.',0,v,'Lee la escala de IAS desde cero en sentido horario.');
  numeric(i,'¿Qué altitud indica la ventana ALT?',alt,'ft',500,'ALT muestra '+alt+' pies. El VSI indica el cambio por minuto.',2,v,'Busca el número completo de la ventana ALT.');
  numeric(i,'¿A qué régimen gira el motor?',rpm,'rpm',100,'La aguja señala '+rpm/100+' centenas. Multiplica esa lectura por 100.',3,v,'En este tacómetro, 20 equivale a 2000 rpm.');
  add('Orientación','¿Qué rumbo señala el índice superior de la brújula?',[pad(hdg),pad(hdg+90),pad(hdg+180)],'La marca superior está en '+pad(hdg)+'. Cada división equivale a 10°.',4,v,'Lee la escala bajo el triángulo dorado.');
  numeric(i,'¿Qué velocidad vertical marca el VSI?',vs,'ft/min',200,'La lectura es '+vs+' ft/min. El avión está en '+(vs>0?'ascenso.':'descenso.'),5,v,'Mira el signo y la escala. Cada división pequeña equivale a 100 ft/min.');
  add('Actitud','¿Qué alabeo muestra el horizonte artificial?',[Math.abs(bank)+'° a la '+side,Math.abs(bank)+'° a la '+(bank>0?'izquierda':'derecha'),(Math.abs(bank)+10)+'° a la '+side],'El ala '+side+' está más baja. El índice blanco se ha desplazado '+Math.abs(bank)+'° hacia ese lado.',1,v,'El índice blanco superior marca el lado del alabeo. Cada raya son 5°.');
  add('Orientación','¿Cuál es el rumbo opuesto al que aparece en HDG?',[pad(hdg+180),pad(hdg-90),pad(hdg+90)],'El rumbo opuesto está a media vuelta de '+pad(hdg)+', es decir, '+pad(hdg+180)+'.',4,v,'Suma 180° y resta 360° si completas una vuelta.');
  const mins=i%3+1,final=alt+vs*mins;
  numeric(i,'Si el VSI se mantiene durante '+mins+' min, ¿qué altitud indicará ALT al final?',final,'ft',200,alt+' + ('+vs+' × '+mins+') = '+final+' ft.',5,v,'Suma a la altitud inicial el cambio por minuto multiplicado por el tiempo.');
  const gs=90+6*i,time=10*(1+i%4),nm=gs*time/60;
  numeric(i,'Con una velocidad sobre el suelo de '+gs+' kt, ¿cuántas millas náuticas recorres en '+time+' min?',nm,'NM',5,gs+' × '+time+' ÷ 60 = '+nm+' NM.',-1,v,'Usa la velocidad sobre el suelo de la pregunta. Convierte los minutos a horas.');
  const turn=i%2?60:-40;
  add('Orientación','Desde el rumbo de HDG, gira '+Math.abs(turn)+'° a la '+(turn>0?'derecha':'izquierda')+'. ¿Cuál será el nuevo rumbo?',[pad(hdg+turn),pad(hdg-turn),pad(hdg+180)],'Desde '+pad(hdg)+(turn>0?' sumas 60°':' restas 40°')+' y llegas a '+pad(hdg+turn)+'.',4,v,'A la derecha los grados aumentan. Tras 359° viene 000°.');
 }
 const find=[
 ['la velocidad indicada en nudos','la actitud del avión','la altitud indicada','las revoluciones del motor','el rumbo actual','el régimen de ascenso o descenso'],
 ['la lectura IAS','la inclinación de las alas','la lectura en pies sobre la referencia ajustada','la escala RPM × 100','la rosa de rumbos','la lectura en ft/min'],
 ['la aguja de velocidad respecto al aire','la posición del morro respecto al horizonte','la ventana ALT','el instrumento que mide el giro del motor','el instrumento con la escala de 360°','el indicador que marca cero en vuelo nivelado estable']
 ];
 find.forEach((list,j)=>list.forEach((name,i)=>add('Identifica en el panel','Toca en la cabina '+name+'.',[instruments[i]],descriptions[i],i,{hdg:90*j,ias:80+j*20,vs:j*500,alt:3500+j*500},descriptions[i],true)));
 const facts=[
 ['¿Cuántos minutos son 0,7 horas?','42','7','70','Multiplica la fracción de hora por 60.'],
 ['¿Qué representa un nudo?','Una milla náutica por hora','Un kilómetro por hora','Un pie por segundo','El nudo expresa velocidad. Una milla náutica equivale a 1852 metros.'],
 ['¿Qué significa GS?','Velocidad sobre el suelo','Velocidad indicada','Velocidad vertical','GS corresponde a ground speed. Es la velocidad respecto al terreno.'],
 ['¿Qué rumbo corresponde al oeste?','270°','090°','180°','La rosa de rumbos sitúa el oeste a 270°.'],
 ['¿Qué rumbo corresponde al sur?','180°','000°','090°','El sur está a media vuelta del norte.'],
 ['¿Qué valor representa el este?','090°','270°','360°','Desde el norte hay un cuarto de vuelta hacia la derecha.'],
 ['¿Qué unidad es hPa?','Hectopascal','Pie por hora','Caballo de potencia','El hectopascal es una unidad de presión.'],
 ['¿Qué significa AGL?','Altura sobre el terreno','Velocidad real','Rumbo geográfico','AGL toma como referencia el terreno debajo del avión.'],
 ['¿Qué significa MSL?','Nivel medio del mar','Nivel de combustible','Masa total','MSL identifica la referencia del nivel medio del mar.'],
 ['¿Qué movimiento eleva o baja el morro?','Cabeceo','Guiñada','Alabeo','El cabeceo gira alrededor del eje transversal.'],
 ['¿Qué giro se produce alrededor del eje vertical?','Guiñada','Alabeo','Cabeceo','La guiñada orienta el morro hacia un lado u otro.'],
 ['¿Qué superficies intervienen principalmente en el alabeo?','Alerones','Tren de aterrizaje','Timón de dirección','Los alerones modifican la sustentación de forma diferente entre las alas.'],
 ['¿Qué fuerza se opone al avance en el aire?','Resistencia','Empuje','Sustentación','La resistencia se opone al movimiento respecto al aire.'],
 ['¿Qué fuerza se dirige hacia el centro de la Tierra?','Peso','Empuje','Sustentación','El peso es la fuerza gravitatoria.'],
 ['¿Qué se espera en vuelo recto, horizontal y a velocidad constante?','Fuerza neta cero','Empuje siempre mayor que resistencia','Peso cero','Sin aceleración, las fuerzas se compensan.'],
 ['¿Qué aparece en un METAR?','Observaciones meteorológicas','Un listado de pasajeros','Un plano de cabina','El METAR describe condiciones observadas en un aeródromo.'],
 ['¿Qué información ofrece un TAF?','Pronóstico de aeródromo','Altitud actual','Posición del avión','Un TAF describe las condiciones previstas para un periodo.'],
 ['En 27012KT, ¿de dónde viene el viento?','Del oeste','Del este','Del norte','270 indica procedencia oeste y 12KT indica 12 nudos.'],
 ['¿Qué significa ETA?','Hora estimada de llegada','Tiempo transcurrido','Cantidad de combustible','ETA es la hora prevista de llegada, mientras que ETE es la duración estimada del trayecto.'],
 ['¿Qué parte del avión suele alojar a los pasajeros?','Fuselaje','Empenaje','Alerón','El fuselaje es el cuerpo principal del avión.'],
 ['¿Cómo se deletrea SLA en el alfabeto aeronáutico?','Sierra Lima Alfa','Sierra London Alfa','Sugar Lima Able','Sierra representa S, Lima representa L y Alfa representa A.'],
 ['¿Qué significa RWY en un plano?','Pista','Calle de rodaje','Plataforma','RWY abrevia runway. Para calle de rodaje se usa TWY.']
 ];
 facts.forEach(([q,a,b,c,w],i)=>add('Cultura aeronáutica',q,[a,b,c],w,-1,{hdg:i*10},'Pista de repaso · '+w));
 return items;
}

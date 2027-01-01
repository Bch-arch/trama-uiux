'use strict';
const bySource22=Object.fromEntries(bases22.flatMap(s=>s.ids.map(id=>[id,s])));
function selection22(){return bases22.find(s=>s.id===state.source)}
function list22(){return selection22()?.ids||seleccion22}
function inspire22(){
 const selected=selection22(),key=selected?.id||'';
 const origins=bases22.map(s=>['#inspiracion/'+s.id,s.name,'layers']);
 menu34([['',[['#descubrir','Tendencias','trending'],['#inspiracion/sitios','Más sitios','websites']]],['Demos por fuente',[['#inspiracion','Selección','grid'],...origins]]],'#inspiracion'+(key?'/'+key:''),selected?link34(selected.links[0].url,'Visitar '+selected.name,'switch34'):'','Fuentes');
 if(selected){$('#title').textContent=selected.name;document.title=selected.name+' · Trama'}
}
function credit22(id){
 const s=bySource22[id],record=inspos22[id];
 if(!s||!record)return '';
 return '<a class="origin22" target="_blank" rel="noopener noreferrer" title="'+html(record[0])+'" aria-label="Ver referencia de '+html(methods[id].title)+' en '+s.name+'" href="'+html(record[1])+'">'+s.name+icon('link',13)+'</a>';
}


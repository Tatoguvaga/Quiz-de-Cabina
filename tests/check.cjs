const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={},saved={},ctx=new Proxy({},{get:(t,k)=>t[k]||(()=>ctx)});
function element(){
 return {clientWidth:660,clientHeight:140,children:[],dataset:{},style:{},classList:{add(){},toggle(){}},getContext:()=>ctx,
 append(x){this.children.push(x);this.firstChild=this.children[0]},replaceChildren(){this.children=[]},scrollIntoView(){},focus(){},click(){this.onclick()},setAttribute(){},parentNode:{append(){}}};
}
const document={getElementById:id=>nodes[id]??=element(),createElement:element,addEventListener(){},querySelectorAll:()=>[]};
const sandbox={ResizeObserver:class{observe(){}},document,window:{scrollTo(){}},performance:{now:()=>1},setInterval(){},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},assert,console};
const source=['questions','panel','game'].map(s=>fs.readFileSync(__dirname+'/../'+s+'.js','utf8')).join('\n');
vm.runInNewContext(source+`
assert.equal(all.length,200);
assert.equal(new Set(all.map(q=>q.question+q.options[0])).size,200);
assert.equal(new Set(deal()).size,200);
for(const q of all){
 assert.equal(new Set(q.options).size,q.touch?1:3);
 if(q.touch)assert.equal(q.options[0],instruments[q.focus]);
 assert(q.why&&q.hint);
 renderPanel(q)
}
for(let i=0;i<6;i++){
 choose(i);start();
 while(st.phase!=='done'){
 const q=st.q;
 if(q.touch)inspect(q.focus);else $('answers').children.find(b=>b.dataset.value===q.options[0]).click();
 $('next').click()
 }
 assert.equal($('result').className,'win');assert.equal(st.correct,modes[i][2]);
 start();
 while(st.phase!=='done'){answer('X');$('next').click()}
 assert.equal($('result').className,'loss')
}
choose(3);start();st.left=0;tick();assert(st.end);$('next').click();assert.equal(st.phase,'done');
assert(won(5,40,0)&&!won(5,39,0));assert(won(4,15,0)&&!won(4,14,0));
console.log('OK: 200 preguntas, seis modos, victorias, derrotas y reloj');
`,sandbox);

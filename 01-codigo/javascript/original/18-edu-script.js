(function(){
'use strict';
const $=id=>document.getElementById(id), key='pombuddy_edu_profile_v1';
const courses={
'Pedagogia':['Fundamentos da Educação','Didática','Psicologia da Educação','Alfabetização e Letramento','Educação Inclusiva','Currículo e Avaliação'],
'Ciência da Computação':['Algoritmos','Programação','Matemática Discreta','Banco de Dados','Estruturas de Dados','Sistemas Operacionais','Redes de Computadores','Engenharia de Software'],
'Administração':['Teoria da Administração','Contabilidade','Economia','Marketing','Gestão de Pessoas','Finanças'],
'Direito':['Introdução ao Direito','Direito Constitucional','Direito Civil','Direito Penal','Direito Administrativo','Processo Civil'],
'Enfermagem':['Anatomia','Fisiologia','Saúde Coletiva','Fundamentos de Enfermagem','Farmacologia','Semiologia'],
'Psicologia':['Psicologia Geral','Desenvolvimento Humano','Psicologia Social','Neurociência','Métodos de Pesquisa','Psicopatologia'],
'Medicina':['Anatomia','Fisiologia','Bioquímica','Histologia','Patologia','Saúde Coletiva'],
'Engenharia Civil':['Cálculo','Física','Mecânica dos Sólidos','Materiais de Construção','Topografia','Estruturas'],
'Arquitetura e Urbanismo':['Desenho Arquitetônico','História da Arquitetura','Projeto Arquitetônico','Urbanismo','Conforto Ambiental','Estruturas'],
'Nutrição':['Bioquímica','Anatomia','Nutrição Humana','Avaliação Nutricional','Dietética','Saúde Pública'],
'Biomedicina':['Biologia Celular','Microbiologia','Imunologia','Genética','Bioquímica','Análises Clínicas'],
'Jornalismo':['Redação Jornalística','Teorias da Comunicação','Fotojornalismo','Ética','Jornalismo Digital','Reportagem'],
'Design Gráfico':['Fundamentos do Design','Tipografia','Teoria das Cores','Design Digital','Identidade Visual','UX/UI'],
'Ciências Contábeis':['Contabilidade Geral','Matemática Financeira','Direito Tributário','Auditoria','Controladoria','Custos'],
'Educação Física':['Anatomia','Fisiologia do Exercício','Biomecânica','Treinamento Esportivo','Didática','Saúde Coletiva']};
const technicalCourses={
'Desenvolvimento de Sistemas':['Lógica de Programação','Algoritmos','Programação Web','Banco de Dados','Engenharia de Software','Redes de Computadores'],
'Informática':['Fundamentos de Informática','Sistemas Operacionais','Manutenção de Computadores','Redes','Programação','Segurança da Informação'],
'Administração':['Fundamentos de Administração','Gestão de Pessoas','Marketing','Finanças','Empreendedorismo','Processos Administrativos'],
'Enfermagem':['Anatomia e Fisiologia','Fundamentos de Enfermagem','Biossegurança','Saúde Coletiva','Farmacologia Básica','Primeiros Socorros'],
'Eletrotécnica':['Eletricidade Básica','Circuitos Elétricos','Instalações Elétricas','Máquinas Elétricas','Comandos Elétricos','Segurança do Trabalho'],
'Mecânica':['Desenho Técnico','Metrologia','Materiais Mecânicos','Processos de Fabricação','Manutenção Mecânica','Máquinas e Equipamentos'],
'Edificações':['Desenho Técnico','Materiais de Construção','Topografia','Projetos de Edificações','Orçamento de Obras','Segurança na Construção'],
'Logística':['Gestão de Estoques','Transporte e Distribuição','Cadeia de Suprimentos','Armazenagem','Custos Logísticos','Planejamento Logístico'],
'Segurança do Trabalho':['Prevenção de Acidentes','Ergonomia','Higiene Ocupacional','Legislação de Segurança','Gestão de Riscos','Primeiros Socorros'],
'Química':['Química Analítica','Química Orgânica','Operações de Laboratório','Análises Químicas','Controle de Qualidade','Segurança em Laboratório'],
'Automação Industrial':['Eletrônica','Controladores Lógicos Programáveis','Sensores e Atuadores','Instrumentação','Sistemas de Controle','Redes Industriais'],
'Agropecuária':['Produção Vegetal','Produção Animal','Solos','Mecanização Agrícola','Gestão Rural','Sustentabilidade'],
'Nutrição e Dietética':['Nutrição Básica','Higiene dos Alimentos','Técnica Dietética','Segurança Alimentar','Educação Nutricional','Planejamento de Cardápios'],
'Marketing':['Fundamentos de Marketing','Comportamento do Consumidor','Marketing Digital','Pesquisa de Mercado','Comunicação','Vendas'],
'Contabilidade':['Contabilidade Básica','Escrituração Contábil','Matemática Financeira','Tributos','Custos','Rotinas Contábeis']};
const curricula={
fund1:['Língua Portuguesa','Matemática','Ciências','História','Geografia','Arte','Educação Física','Inglês','Ensino Religioso'],
fund2:['Língua Portuguesa','Matemática','Ciências','História','Geografia','Arte','Educação Física','Língua Inglesa','Ensino Religioso'],
medio:['Língua Portuguesa','Literatura','Redação','Matemática','Biologia','Física','Química','História','Geografia','Filosofia','Sociologia','Inglês','Arte','Educação Física','Projeto de Vida'],
livre:['Matemática','Português','Inglês','Programação','Redação','História','Geografia','Ciências']};
const examples={
'Matemática':['Operações e resolução de problemas','Frações, proporções e porcentagens','Geometria e medidas'],
'Língua Portuguesa':['Interpretação de texto','Gramática e pontuação','Produção textual'],
'Português':['Interpretação de texto','Gramática','Produção de texto'],
'Literatura':['Gêneros literários','Escolas literárias','Análise de obras'],
'Redação':['Estrutura do texto','Argumentação','Revisão de redação'],
'Biologia':['Citologia','Genética','Ecologia'],
'Física':['Cinemática','Leis de Newton','Energia'],
'Química':['Estrutura atômica','Tabela periódica','Ligações químicas'],
'História':['História do Brasil','História mundial','Análise de fontes'],
'Geografia':['Cartografia','Clima e vegetação','Geopolítica'],
'Filosofia':['Introdução à filosofia','Ética','Pensadores clássicos'],
'Sociologia':['Cultura e sociedade','Desigualdade social','Cidadania'],
'Ciências':['Corpo humano','Meio ambiente','Matéria e energia'],
'Arte':['Linguagens artísticas','História da arte','Criação artística'],
'Educação Física':['Saúde e movimento','Esportes','Práticas corporais'],
'Inglês':['Vocabulário básico','Leitura e interpretação','Gramática'],
'Língua Inglesa':['Vocabulário','Interpretação','Comunicação'],
'Projeto de Vida':['Metas pessoais','Planejamento de estudos','Escolhas profissionais']};
const icons={'Matemática':'➗','Língua Portuguesa':'📝','Português':'📝','Literatura':'📖','Redação':'✍️','Biologia':'🧬','Física':'⚛️','Química':'🧪','História':'📜','Geografia':'🌎','Inglês':'🇬🇧','Língua Inglesa':'🇬🇧','Ciências':'🔬','Arte':'🎨','Educação Física':'🏃','Filosofia':'💭','Sociologia':'👥','Programação':'💻'};
const safeRead=()=>{try{return JSON.parse(localStorage.getItem(key))}catch(e){return null}};
let profile=safeRead()||{level:'medio',year:'1º ano',course:'Ciência da Computação',techCourse:'Desenvolvimento de Sistemas',college:'',subjects:null};
function opts(select,arr){select.replaceChildren();for(const val of arr){const opt=document.createElement('option');opt.value=val;opt.textContent=val;select.append(opt)}}
function suggested(){if(profile.level==='superior')return [...(courses[profile.course]||courses['Ciência da Computação'])];if(profile.level==='tecnico')return [...(technicalCourses[profile.techCourse]||technicalCourses['Desenvolvimento de Sistemas'])];if(profile.level==='medio_tecnico')return [...new Set([...curricula.medio,...(technicalCourses[profile.techCourse]||technicalCourses['Desenvolvimento de Sistemas'])])];return [...(curricula[profile.level]||curricula.medio)]}
function updateForm(keep=true){const l=profile.level;const ys=l==='fund1'?[1,2,3,4,5].map(n=>n+'º ano'):l==='fund2'?[6,7,8,9].map(n=>n+'º ano'):(l==='medio'||l==='medio_tecnico')?[1,2,3].map(n=>n+'º ano'):l==='tecnico'?Array.from({length:8},(_,i)=>(i+1)+'º módulo / semestre'):l==='superior'?Array.from({length:12},(_,i)=>(i+1)+'º semestre'):['Não se aplica'];
$('pbEduYearWrap').classList.toggle('pb-edu-hidden',l==='livre');$('pbEduCourseWrap').classList.toggle('pb-edu-hidden',l!=='superior');$('pbEduTechWrap').classList.toggle('pb-edu-hidden',l!=='tecnico'&&l!=='medio_tecnico');$('pbEduCollegeWrap').classList.toggle('pb-edu-hidden',l!=='superior');
opts($('pbEduYear'),ys);if(!ys.includes(profile.year))profile.year=ys[0];$('pbEduYear').value=profile.year;
opts($('pbEduTech'),Object.keys(technicalCourses));if(!technicalCourses[profile.techCourse])profile.techCourse='Desenvolvimento de Sistemas';$('pbEduTech').value=profile.techCourse;opts($('pbEduCourse'),Object.keys(courses));if(!courses[profile.course])profile.course='Ciência da Computação';$('pbEduCourse').value=profile.course;$('pbEduCollege').value=profile.college||'';
if(!keep||!Array.isArray(profile.subjects))profile.subjects=suggested();
const names=[...new Set([...suggested(),...profile.subjects])];const root=$('pbEduSubjects');root.replaceChildren();for(const name of names){const lab=document.createElement('label'),ck=document.createElement('input');ck.type='checkbox';ck.checked=profile.subjects.includes(name);ck.addEventListener('change',()=>{profile.subjects=ck.checked?[...profile.subjects,name]:profile.subjects.filter(s=>s!==name);renderLibrary()});lab.append(ck,document.createTextNode(name));root.append(lab)}renderLibrary()}
function renderLibrary(){const names=profile.subjects||[];const carousel=$('lessonCarousel');carousel.replaceChildren();const title=$('lessonFeatureTitle');const list=$('pbLessonList');if(!names.length){title.textContent='Escolha uma disciplina';$('lessonFeatureText').textContent='Selecione uma matéria na configuração acima.';list.replaceChildren();$('pbEduSummary').textContent='Selecione pelo menos uma disciplina.';return}
let selected=names.includes(window.pbEduCurrent)?window.pbEduCurrent:names[0];window.pbEduCurrent=selected;
for(const name of names){const b=document.createElement('button');b.type='button';b.className='lesson-tile pb-edu-subject'+(selected===name?' active':'');const symbol=document.createElement('span');symbol.className='lesson-symbol';symbol.textContent=icons[name]||'📚';const strong=document.createElement('b');strong.textContent=name;const small=document.createElement('small');small.textContent='3 tópicos de exemplo';const em=document.createElement('em');em.textContent='Explorar aulas →';b.append(symbol,strong,small,em);b.addEventListener('click',()=>{window.pbEduCurrent=name;renderLibrary()});carousel.append(b)}
const topics=examples[selected]||['Introdução a '+selected,'Conceitos fundamentais de '+selected,'Exercícios e revisão de '+selected];title.textContent=selected+': '+topics[0];$('lessonFeatureText').textContent='Aulas demonstrativas e pesquisas de vídeos para seu nível de ensino e curso.';$('materialSubject').textContent=selected;
const mats=$('subjectMaterials');mats.replaceChildren();for(const t of ['📄 Resumo de '+selected,'✍️ Exercícios de '+selected,'📌 Roteiro de revisão']){const div=document.createElement('div');div.className='task';div.textContent=t;mats.append(div)}
list.replaceChildren();let completed=0;topics.forEach((topic,i)=>{const row=document.createElement('div');row.className='pb-lesson-row';const ck=document.createElement('input');ck.type='checkbox';const id='pb_edu_done_'+[profile.level,profile.year,profile.course,selected,i].join('|');try{ck.checked=localStorage.getItem(id)==='1'}catch(e){}if(ck.checked)completed++;ck.onchange=()=>{try{localStorage.setItem(id,ck.checked?'1':'0')}catch(e){};renderProgress()};const span=document.createElement('span');span.textContent=topic;const link=document.createElement('a');link.href='https://www.youtube.com/results?search_query='+encodeURIComponent(selected+' '+topic+' '+profile.year+' videoaula');link.target='_blank';link.rel='noopener noreferrer';link.textContent='▶ Buscar videoaula';row.append(ck,span,link);list.append(row)});
function renderProgress(){const n=[...list.querySelectorAll('input[type=checkbox]')].filter(c=>c.checked).length;$('pbEduSummary').textContent=(profile.level==='superior'?profile.course+' · ':'')+profile.year+' · '+names.length+' disciplinas · '+n+'/'+topics.length+' tópicos concluídos em '+selected}
renderProgress();
// Keep the existing featured video button functional with the selected subject.
window.pbEduSearch=()=>window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(selected+' '+topics[0]+' '+profile.year+' videoaula'),'_blank','noopener');
}
$('pbEduLevel').value=profile.level;$('pbEduLevel').addEventListener('change',e=>{profile.level=e.target.value;profile.year='';profile.subjects=null;updateForm(false)});
$('pbEduYear').addEventListener('change',e=>{profile.year=e.target.value;renderLibrary()});$('pbEduCourse').addEventListener('change',e=>{profile.course=e.target.value;profile.subjects=null;updateForm(false)});$('pbEduTech').addEventListener('change',e=>{profile.techCourse=e.target.value;profile.subjects=null;updateForm(false)});
$('pbEduSave').addEventListener('click',()=>{profile.year=$('pbEduYear').value;profile.college=$('pbEduCollege').value.trim();try{localStorage.setItem(key,JSON.stringify(profile))}catch(e){}renderLibrary();$('pbEduSummary').textContent='✓ Perfil de estudos salvo neste navegador. '+$('pbEduSummary').textContent});
$('pbEduReset').addEventListener('click',()=>{profile.subjects=null;updateForm(false)});
$('lessonWatchBtn').onclick=()=>window.pbEduSearch?.();
// Original arrow controls call moveLesson; override to follow dynamic subject tiles.
window.moveLesson=function(dir){const names=profile.subjects||[];if(!names.length)return;const idx=names.indexOf(window.pbEduCurrent);window.pbEduCurrent=names[(idx+dir+names.length)%names.length];renderLibrary()};
window.pbSetEducation=function(data){profile={...profile,...data,subjects:null};$('pbEduLevel').value=profile.level;updateForm(false);try{localStorage.setItem(key,JSON.stringify(profile))}catch(e){}renderLibrary()};
updateForm(true);
})();
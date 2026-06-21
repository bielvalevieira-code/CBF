
const players=[
'Bruno Guimarães','Casemiro','Danilo Santos','Ederson','Fabinho','Lucas Paquetá',
'Endrick','Gabriel Martinelli','Igor Thiago','Luiz Henrique','Matheus Cunha',
'Neymar','Raphinha','Rayan','Vinícius Jr'
];

function enterSystem(){
document.getElementById('loading').style.display='none';
document.getElementById('app').classList.remove('hidden');
}

const grid=document.getElementById('players');

players.forEach(name=>{
const card=document.createElement('div');
card.className='card';
card.innerHTML=`
<div class="avatar">FOTO</div>
<h3>${name}</h3>
<p>Clique para acessar o dossiê</p>`;
card.onclick=()=>openPlayer(name);
grid.appendChild(card);
});

function openPlayer(name){
document.getElementById('playerName').innerText=name;
document.getElementById('modal').classList.remove('hidden');
}

function closeModal(){
document.getElementById('modal').classList.add('hidden');
}

function filterPlayers(){
const t=document.getElementById('search').value.toLowerCase();
document.querySelectorAll('.card').forEach(c=>{
c.style.display=c.innerText.toLowerCase().includes(t)?'block':'none';
});
}

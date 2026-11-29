/*
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
} from "./config.js";

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
*/

const $=id=>document.getElementById(id);let parties=JSON.parse(localStorage.getItem('demoParties')||'[]');let deputies=JSON.parse(localStorage.getItem('demoDeputies')||'[]');$('menuBtn').onclick=()=>$('nav').classList.toggle('open');function showPanel(which){$('adminPanel').classList.toggle('hidden',which!=='admin');$('deputyPanel').classList.toggle('hidden',which!=='deputy');if(which==='admin')render()}function save(){localStorage.setItem('demoParties',JSON.stringify(parties));localStorage.setItem('demoDeputies',JSON.stringify(deputies));render()}function addParty(){let name=$('partyName').value.trim(),code=$('partyCode').value.trim().toUpperCase();if(!name||!code)return alert('Escribe nombre y siglas.');if(parties.some(p=>p.code===code))return alert('Ya existe ese partido.');parties.push({id:crypto.randomUUID(),name,code,active:true});$('partyName').value=$('partyCode').value='';save()}function addDeputy(){let name=$('depName').value.trim(),number=$('depNumber').value.trim().toUpperCase(),party=$('depParty').value,pin=$('depPin').value.trim();if(!name||!number||!party||!pin)return alert('Completa todos los campos.');if(deputies.some(d=>d.number===number))return alert('Ese número ya está registrado.');deputies.push({id:crypto.randomUUID(),name,number,party,pin,active:true});$('depName').value=$('depNumber').value=$('depPin').value='';save()}function deactivate(type,id){if(!confirm('¿Desactivar este registro? Se conservará el historial.'))return;if(type==='party'){let p=parties.find(x=>x.id===id);p.active=false;deputies.filter(d=>d.party===p.code).forEach(d=>d.active=false)}else{let d=deputies.find(x=>x.id===id);d.active=false}save()}function render(){$('partyList').innerHTML=parties.map(p=>`<div class="record"><span>${p.name} (${p.code}) · ${p.active?'Activo':'Inactivo'}</span><button onclick="deactivate('party','${p.id}')">Desactivar</button></div>`).join('')||'<p>No hay partidos registrados.</p>';$('depParty').innerHTML='<option value="">Selecciona partido</option>'+parties.filter(p=>p.active).map(p=>`<option value="${p.code}">${p.code} · ${p.name}</option>`).join('');$('deputyList').innerHTML=deputies.map(d=>`<div class="record"><span>${d.name} · ${d.number} · ${d.party} · ${d.active?'Activo':'Inactivo'}</span><button onclick="deactivate('deputy','${d.id}')">Desactivar</button></div>`).join('')||'<p>No hay diputados registrados.</p>'}function deputyLogin(){let d=deputies.find(x=>x.number===$('loginNumber').value.trim().toUpperCase()&&x.pin===$('loginPin').value.trim()&&x.active);$('loginMessage').textContent=d?`Acceso de demostración reconocido para ${d.name}.`:'No se encontró una cuenta activa con esos datos.'}render();

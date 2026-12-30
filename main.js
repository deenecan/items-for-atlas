/*
Items for Atlas - Copyright (c) 2026 Deen Ecan
SPDX-License-Identifier: AGPL-3.0-only
Original project and source: https://github.com/deenecan/items-for-atlas
Items for Atlas is a community extension. It is not made, endorsed or supported by Atlas VTT or Atlas Online.
Support: https://github.com/deenecan/items-for-atlas/issues

Items for Atlas is free software. You can redistribute it and/or modify
it under the GNU Affero General Public License, version 3 only, as
published by the Free Software Foundation. It comes without any warranty,
including the implied warranties of merchantability and fitness for a
particular purpose. See LICENSE for the full text.

Section 7 terms for the original material contributed by Deen Ecan:

* Under 7(b), preserve the following attribution in the material or in
  the Appropriate Legal Notices displayed by works containing it:
  Items for Atlas - Copyright (c) 2026 Deen Ecan
  https://github.com/deenecan/items-for-atlas
* Under 7(c), do not misrepresent the origin of this material. Mark
  modified versions clearly and reasonably as modified so recipients
  can tell them apart from the original releases.
* Under 7(e), this license grants no trademark rights in the name
  "Items for Atlas" or its branding.

Additional permission under section 7:
You may link or combine this program with Obsidian (or a modified version
of Obsidian) and convey the resulting work. This permission applies only
to the material the author is entitled to license.

Third-party material retains its own terms.
This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode. Only game terms are used (item types, rarities, weapon properties and masteries).
The full GNU AGPL v3 text is included at the end of this file.
*/
'use strict';
/* Items for Atlas VTT. Item cards and character inventories inside Atlas' asset manager. */
const obsidian = require('obsidian');
const { Plugin, PluginSettingTab, Setting, Modal, MarkdownRenderer, MarkdownRenderChild, Component, TFile, Vault, normalizePath, setIcon, parseYaml, stringifyYaml, getLanguage } = obsidian;

/* -------------------------------------------------------------- language */
/* Everything is stored in English; only what is shown on screen changes. The key of each text is the English text itself. */

let LANG = 'en';
const ES = {
 "({0} with two hands)": "({0} a dos manos)",
 "+{0} to AC": "+{0} a la CA",
 "+{0} to attack and damage": "+{0} al ataque y al daño",
 "14 + Dex (max 2)": "14 + DES (máx. 2)",
 "1d6 + 1 at dawn": "1d6 + 1 al amanecer",
 "AC": "CA",
 "Add a coin": "Añadir una moneda",
 "Add items": "Añadir objetos",
 "Amount of {0}": "Cantidad de {0}",
 "Any rarity": "Cualquier rareza",
 "Anyone": "Cualquiera",
 "Are you sure?": "¿Seguro?",
 "Atlas keeps up to {0} units per inventory. There is room for {1} more.": "Atlas guarda hasta {0} unidades por inventario. Caben {1} más.",
 "Automatic": "Automático",
 "Cancel": "Cancelar",
 "Changes the whole plugin, and the items already handed out in Atlas. Automatic follows Obsidian. Texts you write are not translated: each item can have its own version in the other language.": "Cambia todo el plugin y los objetos que ya has repartido en Atlas. Automático sigue el idioma de Obsidian. Lo que escribes no se traduce solo: cada objeto puede llevar su versión en el otro idioma.",
 "Character": "Personaje",
 "Charges": "Cargas",
 "Choose": "Elegir",
 "Choose an item to see its card.": "Elige un objeto para ver su ficha.",
 "Clear filters": "Quitar filtros",
 "Collection": "Colección",
 "Create a campaign in Atlas to see the inventories of its characters.": "Crea una campaña en Atlas para ver los inventarios de sus personajes.",
 "Create a collection in Atlas first. Your items are saved in it.": "Crea antes una colección en Atlas. Tus objetos se guardan en ella.",
 "Create a new item from this one": "Crear un objeto nuevo a partir de este",
 "Create item": "Crear objeto",
 "Create the first item": "Crear el primer objeto",
 "Create weapons, potions, treasures or anything else, and give them to your players.": "Crea armas, pociones, tesoros o lo que quieras, y dáselos a tus jugadores.",
 "Damage": "Daño",
 "Damage type": "Tipo de daño",
 "Damage with two hands": "Daño a dos manos",
 "Delete": "Eliminar",
 "Description": "Descripción",
 "Description in {0}": "Descripción en {0}",
 "Disadvantage": "Desventaja",
 "Disadvantage on Stealth": "Desventaja en Sigilo",
 "Done": "Terminar",
 "Edit": "Editar",
 "Edit {0}": "Editar {0}",
 "Equip": "Equipar",
 "Give": "Dar",
 "Give to…": "Dar a…",
 "Give {0}": "Dar {0}",
 "In the bag": "En la mochila",
 "Inventories": "Inventarios",
 "It could not be saved: {0}": "No se ha podido guardar: {0}",
 "Item": "Objeto",
 "Item moved to the trash.": "Objeto enviado a la papelera.",
 "Item saved.": "Objeto guardado.",
 "Items": "Objetos",
 "Items for Atlas tab in the asset manager": "Pestaña Items for Atlas en el gestor de recursos",
 "Kilograms (kg)": "Kilos (kg)",
 "Kind of item or character": "Tipo de objeto o personaje",
 "Language": "Idioma",
 "Magic": "Mágico",
 "Magic bonus": "Bonificador mágico",
 "Mastery": "Maestría",
 "Money": "Dinero",
 "Name": "Nombre",
 "Name in {0}": "Nombre en {0}",
 "Needs attunement": "Con sintonización",
 "New item": "Nuevo objeto",
 "No characters yet. Mark a token as a player character, or add players to the campaign.": "Aún no hay personajes. Marca un token como personaje jugador o añade jugadores a la campaña.",
 "No items in this collection yet": "Aún no hay objetos en esta colección",
 "No items match these filters.": "No hay objetos que cumplan estos filtros.",
 "No picture: its initials are shown": "Sin imagen: se ven sus siglas",
 "None": "Ninguno",
 "Nothing here matches the search.": "No hay nada que coincida con la búsqueda.",
 "One less of {0}": "Quitar uno de {0}",
 "One more of {0}": "Sumar uno a {0}",
 "Open items in a window": "Abrir objetos en una ventana",
 "Open items in the asset manager": "Abrir objetos en el gestor de recursos",
 "Open note": "Abrir nota",
 "Open sheet": "Abrir hoja",
 "Optional": "Opcional",
 "Other names, separated by commas": "Otros nombres, separados por comas",
 "Other properties, separated by commas": "Otras propiedades, separadas por comas",
 "Party": "Grupo",
 "Pass": "Pasar",
 "Pass to…": "Pasar a…",
 "Path of the picture": "Ruta de la imagen",
 "Picture (optional)": "Imagen (opcional)",
 "Player of {0}": "Jugador de {0}",
 "Pounds (lb)": "Libras (lb)",
 "Press + to give an item to {0}": "Pulsa + para darle un objeto a {0}",
 "Price": "Precio",
 "Properties": "Propiedades",
 "Quantity": "Cantidad",
 "Range": "Alcance",
 "Rarity": "Rareza",
 "Recharge": "Recupera",
 "Remove": "Eliminar",
 "Remove from the inventory?": "¿Eliminar del inventario?",
 "Remove picture": "Quitar imagen",
 "Required": "Necesaria",
 "Requires attunement": "Requiere sintonización",
 "Attunement": "Sintonización",
 "Bonus": "Bonificador",
 "Stealth": "Sigilo",
 "Save changes": "Guardar cambios",
 "Search items…": "Buscar objetos…",
 "Search the inventory…": "Buscar en el inventario…",
 "Shared by the whole party of {0}": "Compartido por todo el grupo de {0}",
 "Source": "Fuente",
 "Strength needed": "Fuerza mínima",
 "Stats": "Datos",
 "Subtype": "Subtipo",
 "Take off": "Quitarse",
 "That campaign cannot be read.": "No se puede leer esa campaña.",
 "The only thing you must fill in": "Lo único obligatorio",
 "The same item in {0} (optional)": "El mismo objeto en {0} (opcional)",
 "They appear in the search of Atlas’ inventory and in its random tables. It adds one table per collection and keeps it up to date. Needs the Bases core plugin.": "Salen en el buscador del inventario de Atlas y en sus tablas aleatorias. Añade una tabla por colección y la mantiene al día. Necesita el complemento básico Bases.",
 "This inventory is empty.": "Este inventario está vacío.",
 "This inventory was written by a newer Atlas. Update Items for Atlas.": "Este inventario lo ha escrito un Atlas más nuevo. Actualiza Items for Atlas.",
 "To find it by them too": "Para encontrarlo también así",
 "Turned off, the panel opens in its own window.": "Si la apagas, el panel se abre en su propia ventana.",
 "Type": "Tipo",
 "Unit shown everywhere. 1 lb counts as 0.5 kg, as in the game.": "Unidad que se ve en todas partes. 1 lb cuenta como 0,5 kg, como en el juego.",
 "Units": "Unidades",
 "Units per purchase": "Unidades por compra",
 "Use a PNG, JPG, WebP, GIF, AVIF, BMP or SVG picture.": "Usa una imagen PNG, JPG, WebP, GIF, AVIF, BMP o SVG.",
 "Use my items in Atlas": "Usar mis objetos en Atlas",
 "Used up when used": "Se gasta al usarlo",
 "Variant": "Variante",
 "Variant of": "Variante de",
 "Variant of {0}": "Variante de {0}",
 "Weight": "Peso",
 "What it is, what it does and how it is used. Obsidian formatting works.": "Qué es, qué hace y cómo se usa. Admite el formato de Obsidian.",
 "Where {0} is worn": "Dónde lleva {0}",
 "Who can attune to it": "Quién puede sintonizar",
 "Worn": "Puesto",
 "Worn on": "Se lleva en",
 "Write a name for the item.": "Escribe un nombre para el objeto.",
 "Write a quantity from 1 to {0}.": "Escribe una cantidad de 1 a {0}.",
 "Written by hand": "Escrito a mano",
 "You have unsaved changes. Press Escape again to discard them.": "Tienes cambios sin guardar. Pulsa Escape otra vez para descartarlos.",
 "You have unsaved changes. Save them, or click again to discard them.": "Tienes cambios sin guardar. Guárdalos, o pulsa otra vez para descartarlos.",
 "Your campaign, a book…": "Tu campaña, un libro…",
 "no player": "sin jugador",
 "{0} charge": "{0} carga",
 "{0} charges": "{0} cargas",
 "{0} has no player in this campaign, so Atlas shows no inventory. Click to create one.": "{0} no tiene jugador en esta campaña y Atlas no enseña su inventario. Pulsa para crearle uno.",
 "{0} now has a player, and an inventory.": "{0} ya tiene jugador e inventario.",
 "{0} of {1}": "{0} de {1}",
 "{0} units": "{0} uds.",
 "{0} × {1} in the inventory of {2}.": "{0} × {1} en el inventario de {2}.",
 "{0}: item created.": "{0}: objeto creado.",
 "All": "Todos",
 "Weapons": "Armas",
 "Armor and shields": "Armaduras y escudos",
 "Gear and ammunition": "Equipo y munición",
 "Tools": "Herramientas",
 "Potions and scrolls": "Pociones y pergaminos",
 "Magic items": "Objetos mágicos",
 "Mounts and vehicles": "Monturas y vehículos",
 "Services": "Servicios",
 "Weapon": "Arma",
 "Armor": "Armadura",
 "Ammunition": "Munición",
 "Gear": "Equipo",
 "Tool": "Herramienta",
 "Mount": "Montura",
 "Vehicle": "Vehículo",
 "Service": "Servicio",
 "Wondrous Item": "Objeto maravilloso",
 "Ring": "Anillo",
 "Potion": "Poción",
 "Staff": "Bastón",
 "Rod": "Vara",
 "Wand": "Varita",
 "Scroll": "Pergamino",
 "common": "común",
 "uncommon": "poco común",
 "rare": "raro",
 "very rare": "muy raro",
 "legendary": "legendario",
 "artifact": "artefacto",
 "acid": "ácido",
 "bludgeoning": "contundente",
 "cold": "frío",
 "fire": "fuego",
 "force": "fuerza",
 "lightning": "relámpago",
 "necrotic": "necrótico",
 "piercing": "perforante",
 "poison": "veneno",
 "psychic": "psíquico",
 "radiant": "radiante",
 "slashing": "cortante",
 "thunder": "trueno",
 "Finesse": "Sutil",
 "Heavy": "Pesada",
 "Light": "Ligera",
 "Medium": "Media",
 "Shield": "Escudo",
 "Loading": "Recarga",
 "Reach": "Gran alcance",
 "Thrown": "Arrojadiza",
 "Two-Handed": "A dos manos",
 "Versatile": "Versátil",
 "Cleave": "Hender",
 "Graze": "Rozar",
 "Nick": "Mellar",
 "Push": "Empujar",
 "Sap": "Debilitar",
 "Slow": "Ralentizar",
 "Topple": "Derribar",
 "Vex": "Molestar",
 "Simple Melee": "Sencilla cuerpo a cuerpo",
 "Simple Ranged": "Sencilla a distancia",
 "Martial Melee": "Marcial cuerpo a cuerpo",
 "Martial Ranged": "Marcial a distancia",
 "Main hand": "Mano principal",
 "Off hand": "Mano secundaria",
 "Head": "Cabeza",
 "Neck": "Cuello",
 "Cloak": "Capa",
 "Body": "Cuerpo",
 "Hands": "Manos",
 "Belt": "Cinturón",
 "Feet": "Pies",
 "Ring I": "Anillo I",
 "Ring II": "Anillo II",
 "English": "inglés",
 "Spanish": "español"
};
const LANGS = { en: 'English', es: 'Español' };
const LANG_NAMES = { en: 'English', es: 'Spanish' };
const otherLang = l => (l === 'es' ? 'en' : 'es');
const T = (k, ...a) => { const s = LANG === 'es' ? ES[k] ?? k : k; return a.length ? s.replace(/\{(\d)\}/g, (_, i) => String(a[i])) : s; };
/** Both languages of a fixed text, to find things whichever one is typed. */
const both = k => (k ? k + ' ' + (ES[k] ?? '') : '');

/* ------------------------------------------------------------------ data */

const COLLECTIONS = 'atlas-vtt/collections', CAMPAIGNS = 'atlas-vtt/campaigns', PARTY = 'party:inventory', MARK = 'atlas-item', FOLDER = 'items', TABLE = 'Items.base', BLOCK = 'atlas-item';
const DEFAULTS = { language: 'auto', weight: 'auto', search: true, tab: true };
const TYPES = ['Weapon', 'Armor', 'Ammunition', 'Gear', 'Tool', 'Mount', 'Vehicle', 'Service', 'Wondrous Item', 'Ring', 'Potion', 'Staff', 'Rod', 'Wand', 'Scroll'];
const RARITIES = ['common', 'uncommon', 'rare', 'very rare', 'legendary', 'artifact'];
const TONES = { common: 'common', uncommon: 'uncommon', rare: 'rare', 'very rare': 'epic', legendary: 'legendary', artifact: 'legendary' };
const DAMAGES = ['acid', 'bludgeoning', 'cold', 'fire', 'force', 'lightning', 'necrotic', 'piercing', 'poison', 'psychic', 'radiant', 'slashing', 'thunder'];
const PROPERTIES = ['Ammunition', 'Finesse', 'Heavy', 'Light', 'Loading', 'Reach', 'Thrown', 'Two-Handed', 'Versatile'];
const MASTERIES = ['Cleave', 'Graze', 'Nick', 'Push', 'Sap', 'Slow', 'Topple', 'Vex'];
const SUBTYPES = { Weapon: ['Simple Melee', 'Simple Ranged', 'Martial Melee', 'Martial Ranged'], Armor: ['Light', 'Medium', 'Heavy', 'Shield'] };
const SLOTS = { 'main-hand': 'Main hand', 'off-hand': 'Off hand', ammunition: 'Ammunition', armour: 'Armor', head: 'Head', neck: 'Neck', cloak: 'Cloak', body: 'Body', hands: 'Hands', belt: 'Belt', feet: 'Feet', 'ring-1': 'Ring I', 'ring-2': 'Ring II' };
const SLOT_CHOICES = ['main-hand', 'off-hand', 'ammunition', 'armour', 'head', 'neck', 'cloak', 'body', 'hands', 'belt', 'feet', 'ring'];
const GROUPS = [
  ['all', 'All', 'layers', () => true],
  ['weapons', 'Weapons', 'sword', o => o.type === 'Weapon'],
  ['armor', 'Armor and shields', 'shield', o => o.type === 'Armor'],
  ['gear', 'Gear and ammunition', 'backpack', o => o.type === 'Gear' || o.type === 'Ammunition'],
  ['tools', 'Tools', 'hammer', o => o.type === 'Tool'],
  ['potions', 'Potions and scrolls', 'flask-conical', o => o.type === 'Potion' || o.type === 'Scroll'],
  ['magic', 'Magic items', 'sparkles', o => o.magic],
  ['mounts', 'Mounts and vehicles', 'tractor', o => o.type === 'Mount' || o.type === 'Vehicle'],
  ['services', 'Services', 'receipt', o => o.type === 'Service'],
];
const COLUMNS = [['name', 'Item'], ['stats', 'Stats'], ['rarity', 'Rarity'], ['price', 'Price'], ['weight', 'Weight']];
/** Properties of an item note, in the order they are written. */
const KEYS = [MARK, 'item_id', 'name', 'name_en', 'name_es', 'language', 'type', 'subtype', 'magic', 'rarity', 'attunement', 'attunement_by', 'consumable', 'slot', 'bonus', 'damage', 'damage_type', 'versatile_damage', 'properties', 'mastery', 'range', 'ac', 'strength', 'stealth_disadvantage', 'charges', 'recharge', 'bundle', 'price', 'weight', 'image', 'source', 'variant_of', 'summary', 'aliases'];

const empty = v => v === undefined || v === null || v === '' || v === false || (Array.isArray(v) && !v.length);
const plain = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const upper = s => (s ? s[0].toUpperCase() + s.slice(1) : '');
const list = v => (Array.isArray(v) ? v.map(String) : v ? String(v).split(/,\s*(?![^()]*\))/).map(s => s.trim()).filter(Boolean) : []);
const slug = s => plain(s).replace(/ /g, '-');
const hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const SKIP = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y', 'o', 'a', 'en', 'para', 'con', 'un', 'una', 'of', 'the', 'and', 'or', 'to', 'with', 'for', 'an', 'in', 'on']);
/** Three letters that stand for an item without a picture. */
function initials(name) {
  const w = plain(name).replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(x => x && !SKIP.has(x));
  return !w.length ? '?' : (w.length === 1 ? w[0].slice(0, 3) : w[0].slice(0, 2) + w[1][0]).toUpperCase();
}

/* Prices and weights are kept as “15 GP” and “3 lb”, and shown in the language on screen. */
const COINS = { CP: 0.01, SP: 0.1, EP: 0.5, GP: 1, PP: 10 }, COINS_ES = { CP: 'pc', SP: 'pp', EP: 'pe', GP: 'po', PP: 'ppt' };
const coinName = c => (LANG === 'es' ? COINS_ES[c] || c : c);
/** The coin a word means. “pp” is platinum in English and silver in Spanish. */
function coinOf(word, lang = LANG) {
  const w = plain(word).trim();
  if (lang === 'es') { const k = Object.keys(COINS_ES).find(c => COINS_ES[c] === w); if (k) return k; }
  return COINS[w.toUpperCase()] ? w.toUpperCase() : Object.keys(COINS_ES).find(c => COINS_ES[c] === w && w !== 'pp') || null;
}
function readNumber(s, lang = LANG) {
  let t = String(s).replace(/[\s\u00a0]/g, '');
  t = lang === 'es' ? (t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '') : t) : /^\d+,\d{1,2}$/.test(t) ? t.replace(',', '.') : t.replace(/,/g, '');
  const n = parseFloat(t); return /^\d*\.?\d+$/.test(t) && Number.isFinite(n) ? n : null;
}
const showNumber = n => { const [a, b] = String(+(+n).toFixed(2)).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, LANG === 'es' ? (a.length > 4 ? '.' : '') : ',') + (b ? (LANG === 'es' ? ',' : '.') + b : ''); };
function readPrice(s, lang = LANG) { const m = /^([\d.,\s\u00a0]+?)\s*(\p{L}+)$/u.exec(String(s ?? '').trim()), n = m && readNumber(m[1], lang), c = m && coinOf(m[2], lang); return n != null && c ? { n, coin: c, gp: n * COINS[c] } : null; }
const showPrice = s => { const p = readPrice(s, 'en'); return p ? showNumber(p.n) + ' ' + coinName(p.coin) : String(s ?? ''); };
const storePrice = s => { const p = readPrice(s); return p ? p.n + ' ' + p.coin : String(s ?? '').trim(); };
/* D&D counts 1 lb as 0.5 kg. */
const UNITS = { lb: 1, lbs: 1, oz: 1 / 16, kg: 2, g: 1 / 500 };
let UNIT = 'lb';
function readWeight(s, lang = LANG) { const m = /^([\d.,\s\u00a0]+?)\s*(lbs?|oz|kg|g)\.?$/i.exec(String(s ?? '').trim()), n = m && readNumber(m[1], lang); return n != null && m ? { n, unit: m[2].toLowerCase().replace('lbs', 'lb'), lb: n * UNITS[m[2].toLowerCase()] } : null; }
const showLb = lb => { const v = UNIT === 'kg' ? lb / 2 : lb; return v > 0 && v < 0.01 ? '< ' + showNumber(0.01) + ' ' + UNIT : showNumber(v) + ' ' + UNIT; };
const showWeight = s => { const w = readWeight(s, 'en'); return w ? showLb(w.lb) : String(s ?? ''); };
const storeWeight = s => { const w = readWeight(s); return w ? w.n + ' ' + w.unit : String(s ?? '').trim(); };

/** An item's name on screen: in the language chosen if it has one, or the one it was written in. */
const nameOf = o => (o.language !== LANG && o['name_' + LANG]) || o.name;
/** “Thrown (20/60 ft.)” → the word is translated and the rest stays as written. */
const property = p => { const m = /^([^()]+?)(\s*\(.*\))?$/.exec(p); return m ? T(m[1]) + (m[2] || '') : p; };
const damageOf = o => (o.damage ? [o.damage, o.damage_type && T(o.damage_type)].filter(Boolean).join(' ') : '');
const statsOf = o => { const b = +o.bonus ? ' +' + o.bonus : ''; return o.damage ? damageOf(o) + b : o.ac ? T('AC') + ' ' + o.ac + b : b ? b.trim() : o.charges ? T(String(o.charges) === '1' ? '{0} charge' : '{0} charges', o.charges) : o.bundle ? T('{0} units', o.bundle) : ''; };
const kindOf = o => [T(o.type), o.subtype && T(o.subtype)].filter(Boolean).join(' · ');
/** Label and value of everything worth reading in an item. */
function facts(o, forAtlas) {
  const r = [], a = (k, v) => { if (!empty(v)) r.push([T(k), String(v)]); };
  if (!forAtlas) { a('Type', kindOf(o)); if (o.magic) a('Rarity', upper(T(o.rarity))); }
  if (o.attunement) a('Attunement', o.attunement_by || T('Required'));
  a('Bonus', !!+o.bonus && (o.type === 'Armor' ? T('+{0} to AC', o.bonus) : T('+{0} to attack and damage', o.bonus)));
  a('Damage', damageOf(o) && damageOf(o) + (o.versatile_damage ? ' ' + T('({0} with two hands)', o.versatile_damage) : ''));
  a('AC', o.ac); a('Properties', list(o.properties).map(property).join(', ')); a('Mastery', o.mastery && T(o.mastery)); a('Range', o.range);
  a('Strength needed', o.strength); a('Stealth', o.stealth_disadvantage && T('Disadvantage'));
  a('Charges', o.charges); a('Recharge', o.recharge); a('Units per purchase', o.bundle);
  if (!forAtlas) a('Price', showPrice(o.price));
  a('Weight', showWeight(o.weight));
  if (!forAtlas) a('Source', o.source);
  return r;
}

/* ------------------------------------------------------------ item notes */

const NOTE_HEAD = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/, NOTE_BLOCK = new RegExp('```' + BLOCK + '\\s*?\\n[\\s\\S]*?```\\n*');
/** Splits a note into its properties, its heading with the card, and the text in each language. */
function readNote(text, language) {
  const t = text.replace(/\r\n/g, '\n'), head = NOTE_HEAD.exec(t)?.[0] || '';
  let rest = t.slice(head.length), top = ''; const b = NOTE_BLOCK.exec(rest);
  if (b) { top = rest.slice(0, b.index + b[0].length); rest = rest.slice(top.length); } else { const h = /^\s*# .*\n?/.exec(rest); if (h) { top = h[0]; rest = rest.slice(h[0].length); } }
  const r = { head, top, text: {} }, i = ('\n' + rest).search(/\n> \[!(en|es)\]/); let main = rest, second = null;
  if (i >= 0) { const l = rest.slice(i).trimEnd().split('\n'); if (l.every(x => x.startsWith('>'))) { second = [/\[!(en|es)\]/.exec(l[0])[1], l.slice(1).map(x => x.replace(/^> ?/, '')).join('\n').trim()]; main = rest.slice(0, i); } }
  r.text[language] = main.trim(); if (second && second[0] !== language) r.text[second[0]] = second[1];
  return r;
}
const writeBody = (text, language) => { const o = otherLang(language), b = (text[o] || '').trim(); return (text[language] || '').trim() + (b ? `\n\n> [!${o}]- ${LANGS[o]}\n` + b.split('\n').map(x => ('> ' + x).trimEnd()).join('\n') : '') + '\n'; };
const textFor = (n, o) => n.text[LANG] || n.text[o.language] || '';
/** Plain text for places that do not read Markdown. */
const flat = md => String(md || '').replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^#{1,6} /gm, '').replace(/\*\*|__|`/g, '').replace(/(^|[\s(])[*_](\S(?:.*?\S)?)[*_](?=[\s).,;:]|$)/gm, '$1$2').replace(/^\s*\|?[\s:|-]+\|[\s:|-]*$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
function firstSentence(md) { const l = flat(md).split('\n').find(x => x.trim() && !/^\s*[|>]/.test(x))?.trim() || '', f = /^.{20,170}?[.!?](?= |$)/.exec(l), r = f ? f[0] : l; return r.length > 170 ? r.slice(0, 165).replace(/\s+\S*$/, '') + '…' : r; }

class Catalog {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.listeners = new Set(); this.cache = null; this.timer = 0; }
  start() {
    const r = e => this.plugin.registerEvent(e), touch = f => { if (f?.path?.startsWith(COLLECTIONS + '/')) this.changed(); };
    r(this.app.metadataCache.on('changed', touch)); r(this.app.metadataCache.on('resolved', () => { if (!this.cache?.length) this.changed(); }));
    r(this.app.vault.on('delete', touch)); r(this.app.vault.on('rename', (f, old) => { if (f.path.startsWith(COLLECTIONS) || old.startsWith(COLLECTIONS)) this.changed(); }));
  }
  stop() { window.clearTimeout(this.timer); this.listeners.clear(); }
  changed() { this.cache = null; window.clearTimeout(this.timer); this.timer = window.setTimeout(() => this.listeners.forEach(f => f()), 100); }
  /** Collections of the library: [{ id, name }]. */
  collections() {
    const dir = this.app.vault.getAbstractFileByPath(COLLECTIONS), names = new Map(); try { for (const c of this.plugin.atlas?.collections?.list?.() || []) names.set(c.id, c.name); } catch { /* Atlas is still starting */ }
    return (dir?.children || []).filter(d => d.children?.some(f => f.name === 'collection.json')).map(d => ({ id: d.name, name: names.get(d.name) || d.name })).sort((a, b) => a.name.localeCompare(b.name));
  }
  all() {
    if (this.cache) return this.cache;
    const r = [];
    const root = this.app.vault.getFolderByPath(COLLECTIONS);
    if (root) Vault.recurseChildren(root, file => {
      if (!(file instanceof TFile) || file.extension !== 'md') return;
      const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
      if (fm?.[MARK] === true) r.push(this.item(file, fm));
    });
    this.byId = new Map(r.map(o => [o.item_id, o])); this.byName = new Map();
    for (const o of r) for (const n of [o.name, o.name_en, o.name_es, o.file.basename]) if (n && !this.byName.has(plain(n))) this.byName.set(plain(n), o);
    r.sort((a, b) => nameOf(a).localeCompare(nameOf(b), LANG));
    return (this.cache = r);
  }
  of(collection) { return this.all().filter(o => o.collection === collection); }
  path(p) { return this.all().find(o => o.path === p) || null; }
  item(file, fm) {
    const o = {}; for (const k of KEYS) if (!empty(fm[k])) o[k] = fm[k];
    Object.assign(o, { file, path: file.path, collection: file.path.split('/')[2], name: String(fm.name || file.basename), language: fm.language === 'es' ? 'es' : 'en', type: TYPES.includes(fm.type) ? fm.type : 'Gear', magic: fm.magic === true, properties: list(fm.properties), aliases: list(fm.aliases) });
    if (!o.magic) { delete o.rarity; delete o.attunement; delete o.attunement_by; } else o.rarity = RARITIES.includes(o.rarity) ? o.rarity : 'common';
    o.item_id = String(o.item_id || file.path); o.gp = readPrice(o.price, 'en')?.gp ?? null; o.lb = readWeight(o.weight, 'en')?.lb ?? null;
    o.searchName = plain([o.name, o.name_en, o.name_es].filter(Boolean).join(' / '));
    o.search = plain([o.searchName, both(o.type), both(o.subtype), both(o.rarity), both(o.damage_type), both(o.mastery), o.damage, o.properties.map(p => p + ' ' + property(p) + ' ' + both(p.replace(/\s*\(.*$/, ''))).join(' '), o.aliases.join(' '), o.summary, o.source].filter(Boolean).join(' '));
    return o;
  }
  image(o) {
    const v = String(o.image || '').trim().replace(/^!?\[\[|\]\]$/g, '').split('|')[0]; if (!v) return null;
    const f = this.app.vault.getAbstractFileByPath(normalizePath(v)) || this.app.metadataCache.getFirstLinkpathDest(v, o.path || '') || this.app.metadataCache.getFirstLinkpathDest(v.split('/').pop(), o.path || ''); // also after moving the folder
    return f instanceof TFile && /^(png|jpe?g|webp|gif|avif|bmp|svg)$/i.test(f.extension) ? this.app.vault.getResourcePath(f) : null;
  }
  /** Makes a folder if it is missing and returns its path. One that differs only in its capitals is used as it is. */
  async folder(path) {
    let p = '';
    for (const x of normalizePath(path).split('/')) {
      const dir = p ? this.app.vault.getAbstractFileByPath(p) : this.app.vault.getRoot(), same = dir?.children?.filter(f => f.children && f.name.toLowerCase() === x.toLowerCase()) || [], old = same.find(f => f.name === x) || same[0];
      p = (p ? p + '/' : '') + (old ? old.name : x); if (!old && !(await this.app.vault.adapter.exists(p))) await this.app.vault.createFolder(p);
    }
    return p;
  }
  /** Variants link by basename across the vault. Ask Obsidian's link index about each candidate. */
  freePath(name, dir, except) {
    const clean = name.replace(/[\\/:*?"<>|#^[\]]/g, '-').replace(/\s+/g, ' ').replace(/^[. ]+|[. ]+$/g, '').slice(0, 100) || 'Item';
    for (let i = 1; ; i++) {
      const base = clean + (i > 1 ? ' ' + i : '');
      const path = `${dir}/${base}.md`;
      const local = this.app.vault.getAbstractFileByPath(path);
      if (local && local !== except) continue;
      const match = this.app.metadataCache.getFirstLinkpathDest(base.normalize('NFC') + '.md', '');
      if (!match || match === except) return path;
    }
  }
  tidy(o, text) {
    const r = {}; for (const k of KEYS) if (!empty(o[k])) r[k] = o[k];
    r[MARK] = true; r.item_id = o.item_id || hex(8); delete r['name_' + r.language];
    if (!r.magic) { delete r.rarity; delete r.attunement; } if (!r.attunement) delete r.attunement_by;
    const s = firstSentence(text[r.language]); if (s) r.summary = s; else delete r.summary;
    return r;
  }
  async create(collection, o, text) {
    const dir = await this.folder(`${COLLECTIONS}/${collection}/${FOLDER}`);
    const r = this.tidy(Object.assign({}, o, { item_id: null }), text);
    return this.app.vault.create(this.freePath(r.name, dir), `---\n${stringifyYaml(r)}---\n\n\`\`\`${BLOCK}\n\`\`\`\n\n${writeBody(text, r.language)}`);
  }
  async save(file, o, text) {
    const r = this.tidy(o, text), before = this.app.metadataCache.getFileCache(file)?.frontmatter?.name || file.basename;
    await this.app.fileManager.processFrontMatter(file, fm => { for (const k of KEYS) if (k in r) fm[k] = r[k]; else delete fm[k]; });
    await this.app.vault.process(file, t => { const n = readNote(t, r.language); return n.head + (n.top ? n.top.replace(/^(\s*)# .*$/m, (_, s) => `${s}# ${r.name}`) : '\n').replace(/\n*$/, '\n\n') + writeBody(text, r.language); });
    if (before !== r.name) { const p = this.freePath(r.name, file.parent.path, file); if (p !== file.path) await this.app.fileManager.renameFile(file, p); }
    return file;
  }
  async read(o) { return readNote(await this.app.vault.cachedRead(o.file), o.language); }
}

/* ---------------------------------------------------- Atlas inventories */
/* Since 0.25 Atlas keeps what each character carries in books.json, in the campaign's folder: one entry per unit, equal ones shown together.
   Atlas keeps keys it does not know, so “atlasItems” holds which card each entry comes from. */

/** Atlas draws an item by the English words in its name or kind. */
const WEAPON_WORDS = [['crossbow', 'ballesta'], ['bow', 'arco'], ['sling', 'honda'], ['dagger', 'knife', 'daga', 'cuchillo'], ['axe', 'hacha'], ['hammer', 'maul', 'martillo'], ['mace', 'club', 'flail', 'maza', 'garrote', 'mangual'], ['halberd', 'glaive', 'alabarda', 'guja'], ['spear', 'lance', 'trident', 'javelin', 'pike', 'lanza', 'tridente', 'jabalina', 'pica'], ['staff', 'baston']];
const WORN_WORDS = [['cloak', 'cape', 'mantle', 'capa', 'manto'], ['boots', 'shoes', 'slippers', 'botas', 'zapatos'], ['gloves', 'gauntlets', 'bracers', 'guantes', 'guanteletes', 'brazales'], ['belt', 'girdle', 'cinturon', 'cinto'], ['amulet', 'necklace', 'pendant', 'amuleto', 'collar', 'colgante'], ['helmet', 'helm', 'hat', 'crown', 'circlet', 'yelmo', 'casco', 'sombrero', 'corona', 'diadema'], ['robe', 'tunic', 'tunica', 'toga'], ['torch', 'lantern', 'lamp', 'antorcha', 'linterna', 'lampara', 'farol'], ['book', 'tome', 'libro', 'tomo', 'grimorio'], ['food', 'rations', 'bread', 'comida', 'raciones', 'pan'], ['gem', 'jewel', 'gema', 'joya']];
const WORD_SLOT = { cloak: 'cloak', boots: 'feet', gloves: 'hands', belt: 'belt', amulet: 'neck', helmet: 'head', robe: 'body', torch: 'off-hand' };
const SLOT_WORD = { head: 'helmet', neck: 'amulet', cloak: 'cloak', body: 'robe', hands: 'gloves', belt: 'belt', feet: 'boots', ring: 'ring' };
const TYPE_WORD = { Ammunition: 'ammunition', Ring: 'ring', Potion: 'potion', Scroll: 'scroll', Wand: 'wand', Rod: 'rod', Staff: 'staff', Mount: 'mount' };
const isShield = o => o.type === 'Armor' && (o.subtype === 'Shield' || /\b(shield|escudo)\b/.test(o.searchName || ''));
function wordOf(o) {
  const has = l => { const t = ' ' + plain([o.searchName, o.subtype].join(' ')).replace(/[^a-z0-9]+/g, ' ') + ' '; return l.find(ws => ws.some(w => t.includes(' ' + w + ' ') || t.includes(' ' + w + 's ')))?.[0]; };
  if (o.type === 'Weapon') return has(WEAPON_WORDS) || 'weapon';
  if (o.type === 'Armor') return isShield(o) ? 'shield' : 'armor';
  return TYPE_WORD[o.type] || SLOT_WORD[o.slot] || has(WORN_WORDS) || (o.magic ? 'wondrous' : '');
}
/** Places where an item can be worn, best first. */
function slotsFor(o) {
  if (!o) return [];
  if (o.slot) return o.slot === 'ring' ? ['ring-1', 'ring-2'] : o.slot === 'main-hand' ? ['main-hand', 'off-hand'] : [o.slot];
  if (['Weapon', 'Staff', 'Rod', 'Wand'].includes(o.type)) return ['main-hand', 'off-hand'];
  if (o.type === 'Armor') return [isShield(o) ? 'off-hand' : 'armour'];
  if (o.type === 'Ammunition') return ['ammunition']; if (o.type === 'Ring') return ['ring-1', 'ring-2'];
  return [WORD_SLOT[wordOf(o)]].filter(Boolean);
}
/** Atlas drops a whole item if one of its lines is empty or too long. */
const line = (v, max = 80) => { const s = [...String(v ?? '').replace(/[\p{C}\p{Z}\s]+/gu, ' ').trim()]; return !s.length ? null : s.length > max ? s.slice(0, max - 1).join('').trim() + '…' : s.join(''); };
const CONTENT = ['name', 'type', 'rarity', 'tone', 'price', 'description', 'properties'];
const contentOf = x => JSON.stringify(CONTENT.map(k => x[k] ?? null));
const newBook = () => ({ items: [], notes: [], pins: [], purse: [], slots: { hidden: [], own: [] }, equipped: [] });
const MAX_ITEMS = 200;

class Books {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.catalog = plugin.catalog; this.listeners = new Set(); this.campaigns = []; this.tokens = new Map(); this.files = new Map(); this.texts = new Map(); this.timer = 0; this.queue = Promise.resolve(); this.based = new Set(); }
  start() {
    const r = e => this.plugin.registerEvent(e), v = this.app.vault, look = f => { if (/^atlas-vtt\/campaigns\/[^/]+\/(books|players|campaign)\.json$/.test(f?.path || '') || /^atlas-vtt\/collections\/[^/]+\/tokens\//.test(f?.path || '')) this.soon(); };
    ['modify', 'create', 'delete', 'rename'].forEach(e => r(v.on(e, look)));
    this.hear = () => this.soon(); this.catalog.listeners.add(this.hear); this.soon(0);
  }
  stop() { this.stopped = true; window.clearTimeout(this.timer); this.catalog.listeners.delete(this.hear); this.listeners.clear(); }
  soon(ms = 250) { if (this.stopped) return; window.clearTimeout(this.timer); this.timer = window.setTimeout(() => { this.queue = this.queue.then(() => this.refresh()).catch(e => console.error('Items for Atlas', e)); }, ms); }
  async json(path) { const f = this.app.vault.getFileByPath(path); if (!f) return null; try { return JSON.parse(await this.app.vault.cachedRead(f)); } catch { return undefined; } }
  /** Tokens of the library, with their picture, their sheet and whether they are a player character. */
  async readTokens() {
    const seen = new Set();
    for (const c of this.app.vault.getAbstractFileByPath(COLLECTIONS)?.children || []) for (const f of this.app.vault.getAbstractFileByPath(c.path + '/tokens')?.children || []) {
      if (f.extension !== 'json') continue; seen.add(f.path); const old = this.files.get(f.path); if (old?.mtime === f.stat.mtime) continue;
      const d = await this.json(f.path), t = d?.atlasRecord || d; if (!t?.id) continue;
      this.files.set(f.path, { mtime: f.stat.mtime, t: { id: t.id, name: String(t.name || ''), image: t.thumbnailPath || t.imagePath || '', sheet: t.statblockPath || '', player: t.playerCharacter === true, collection: c.name } });
    }
    for (const p of [...this.files.keys()]) if (!seen.has(p)) this.files.delete(p);
    this.tokens = new Map([...this.files.values()].map(x => [x.t.id, x.t]));
  }
  async refresh() {
    await this.readTokens(); const r = [];
    for (const d of this.app.vault.getAbstractFileByPath(CAMPAIGNS)?.children || []) {
      if (!d.children?.some(f => f.name === 'campaign.json')) continue;
      const camp = await this.json(d.path + '/campaign.json'), pl = await this.json(d.path + '/players.json'), bk = await this.json(d.path + '/books.json');
      if (bk === undefined || pl === undefined) { this.soon(500); return; } // half written: look again
      const c = { dir: d.path, name: String(camp?.name || d.name), books: bk?.books || {}, links: bk?.atlasItems?.links || {}, owners: [], missing: [] }, played = new Set();
      for (const p of Object.values(pl?.players || {})) for (const id of p?.characters || []) { const t = this.tokens.get(id); if (t && !played.has(id)) { played.add(id); c.owners.push({ id: d.path + '|' + id, key: id, camp: c, name: t.name, token: t, player: String(p.name || '') }); } }
      c.missing = [...this.tokens.values()].filter(t => t.player && !played.has(t.id));
      if (c.owners.length) c.owners.push({ id: d.path + '|' + PARTY, key: PARTY, camp: c, name: '', party: true });
      r.push(c);
    }
    this.campaigns = r; this.listeners.forEach(f => f()); await this.sync();
  }
  owners() { return this.campaigns.flatMap(c => c.owners); }
  owner(id) { return this.owners().find(o => o.id === id) || null; }
  label(o) { return o.party ? T('Party') : o.name; }
  book(o) { return Object.assign(newBook(), o.camp.books[o.key]); }
  card(camp, x, collection) {
    this.catalog.all(); const o = this.catalog.byId.get(camp.links[x.id]); if (o) return o;
    const n = plain(x.name); return this.catalog.byName.get(n) || null;
  }
  /** What someone carries, with equal units on one line. What is worn goes on its own line, like in Atlas. */
  lines(owner) {
    const b = this.book(owner), worn = new Map((b.equipped || []).map(e => [e.item, e.slot])), m = new Map();
    for (const x of b.items || []) { const k = worn.has(x.id) ? x.id : contentOf(x), y = m.get(k); if (y) y.ids.push(x.id); else m.set(k, { key: k, item: x, ids: [x.id], slot: worn.get(x.id) || null, o: this.card(owner.camp, x) }); }
    const weight = x => x.o ? x.o.lb : (x.item.properties || []).map(p => readWeight(p.value) || readWeight(p.value, 'en')).find(Boolean)?.lb;
    return [...m.values()].map(x => Object.assign(x, { name: x.o ? nameOf(x.o) : x.item.name, lb: (weight(x) || 0) * x.ids.length })).sort((a, b2) => !a.slot - !b2.slot || a.name.localeCompare(b2.name, LANG));
  }
  slots(owner) { const s = this.book(owner).slots || {}, h = new Set(s.hidden || []); return [...Object.keys(SLOTS).filter(k => !h.has(k)).map(k => [k, T(SLOTS[k])]), ...(s.own || []).map(x => [x.id, x.name])]; }
  /** How an item is written in the inventory of Atlas. Copies say exactly the same, so that Atlas counts them together. */
  async entry(o) {
    let text = this.texts.get(o.path); const m = o.file.stat.mtime; if (text?.m !== m) this.texts.set(o.path, text = { m, n: await this.catalog.read(o) });
    const w = wordOf(o), type = T(o.type), seen = plain(nameOf(o) + ' ' + type), hint = w && !(' ' + seen + ' ').includes(w === 'armor' ? 'armo' : w) ? ` (${w})` : '';
    return { name: line(nameOf(o)) || 'Item', type: line(type + hint), rarity: o.magic ? line(upper(T(o.rarity))) : null, tone: o.magic ? TONES[o.rarity] || null : null, price: line(showPrice(o.price)), description: flat(textFor(text.n, o)).slice(0, 3900) || null, properties: facts(o, true).map(([label, v]) => ({ label: line(label), value: line(v, 200) })).filter(p => p.label && p.value).slice(0, 16) };
  }
  /** Changes a campaign's file in one go, over what is in it at that moment. */
  async change(camp, fn) {
    const path = camp.dir + '/books.json', f = this.app.vault.getFileByPath(path);
    const run = d => { if (+d.format > 1) throw Error(T('This inventory was written by a newer Atlas. Update Items for Atlas.')); d.books = d.books && typeof d.books === 'object' ? d.books : {}; d.atlasItems = d.atlasItems?.v === 1 ? d.atlasItems : { v: 1, links: {} }; fn(d, k => (d.books[k] = Object.assign(newBook(), d.books[k])));
      const live = new Set(Object.values(d.books).flatMap(b => (b.items || []).map(x => x.id))); for (const id of Object.keys(d.atlasItems.links)) if (!live.has(id)) delete d.atlasItems.links[id]; return JSON.stringify(d, null, 2) + '\n'; };
    if (f) await this.app.vault.process(f, t => run(JSON.parse(t)));
    else { const id = (await this.json(camp.dir + '/players.json'))?.campaignId || (await this.json(camp.dir + '/campaign.json'))?.id; if (!id) throw Error(T('That campaign cannot be read.')); await this.app.vault.create(path, run({ format: 1, campaignId: id, books: {} })); }
    this.queue = this.queue.then(() => this.refresh()); await this.queue;
  }
  async give(owner, o, n = 1) {
    const e = await this.entry(o);
    await this.change(owner.camp, (d, book) => { const b = book(owner.key), room = MAX_ITEMS - b.items.length; if (n > room) throw Error(T('Atlas keeps up to {0} units per inventory. There is room for {1} more.', MAX_ITEMS, Math.max(0, room))); const at = Date.now(); for (let i = 0; i < n; i++) { const id = hex(12); b.items.push(Object.assign({ id }, e, { at })); d.atlasItems.links[id] = o.item_id; } });
  }
  /** One more or one less of a line that is already there. */
  async count(owner, x, by) {
    await this.change(owner.camp, (d, book) => {
      const b = book(owner.key);
      if (by > 0) { if (b.items.length >= MAX_ITEMS) throw Error(T('Atlas keeps up to {0} units per inventory. There is room for {1} more.', MAX_ITEMS, 0)); const id = hex(12), i = b.items.findIndex(y => y.id === x.ids[0]); if (i < 0) return; b.items.splice(i + 1, 0, Object.assign({}, b.items[i], { id, at: Date.now() })); if (d.atlasItems.links[x.ids[0]]) d.atlasItems.links[id] = d.atlasItems.links[x.ids[0]]; } else b.items = b.items.filter(y => y.id !== x.ids[x.ids.length - 1]);
    });
  }
  async remove(owner, x) { const s = new Set(x.ids); await this.change(owner.camp, (d, book) => { const b = book(owner.key); b.items = b.items.filter(y => !s.has(y.id)); b.equipped = b.equipped.filter(e => !s.has(e.item)); }); }
  async move(owner, x, to, n) {
    const s = new Set(x.ids.slice(-n));
    await this.change(owner.camp, (d, book) => { const a = book(owner.key), b = book(to.key), go = a.items.filter(y => s.has(y.id)); if (b.items.length + go.length > MAX_ITEMS) throw Error(T('Atlas keeps up to {0} units per inventory. There is room for {1} more.', MAX_ITEMS, MAX_ITEMS - b.items.length)); a.items = a.items.filter(y => !s.has(y.id)); a.equipped = a.equipped.filter(e => !s.has(e.item)); b.items.push(...go); });
  }
  /** Puts one unit in a slot, or takes it off (null). Whatever was there goes back to the bag. */
  async wear(owner, x, slot) { const id = x.ids[0]; await this.change(owner.camp, (d, book) => { const b = book(owner.key); b.equipped = b.equipped.filter(e => e.item !== id && e.slot !== slot); if (slot) b.equipped.push({ slot, item: id }); }); }
  async purse(owner, coins) { await this.change(owner.camp, (d, book) => { book(owner.key).purse = coins.filter(c => c.name).slice(0, 6); }); }
  /** Atlas only shows the inventory of characters that belong to a player. */
  async addPlayer(camp, token) {
    const path = camp.dir + '/players.json', f = this.app.vault.getFileByPath(path);
    const put = d => {
      if (+d.format > 1) throw Error(T('That campaign cannot be read.')); d.players = d.players && typeof d.players === 'object' ? d.players : {};
      const used = new Set(Object.values(d.players).map(x => x?.code)); let code; do code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)); while (used.has(code));
      const key = [...crypto.getRandomValues(new Uint8Array(20))].map(b => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');
      d.players[key] = { name: line(T('Player of {0}', token.name), 30), code, characters: [token.id], addedAt: Date.now() }; return JSON.stringify(d, null, 2) + '\n';
    };
    if (f) await this.app.vault.process(f, t => put(JSON.parse(t))); else { const c = await this.json(camp.dir + '/campaign.json'); if (!c?.id) throw Error(T('That campaign cannot be read.')); await this.app.vault.create(path, put({ format: 1, campaignId: c.id, players: {} })); }
    this.queue = this.queue.then(() => this.refresh()); await this.queue;
  }
  /** What has been handed out says the same as its card, also after editing it or changing the language. */
  async sync() {
    if (this.app.workspace.layoutReady && this.plugin.settings.search) for (const c of new Set(this.catalog.all().map(o => o.collection))) await this.table(c);
    for (const c of this.campaigns) {
      const now = new Map(); let differs = false;
      for (const b of Object.values(c.books)) for (const x of b?.items || []) { const o = this.card(c, x); if (!o) continue; if (!now.has(o)) now.set(o, await this.entry(o)); if (contentOf(now.get(o)) !== contentOf(x)) differs = true; }
      if (!differs || (await this.json(c.dir + '/books.json'))?.taller) continue; // “Taller integrado” already writes this file
      await this.app.vault.process(this.app.vault.getFileByPath(c.dir + '/books.json'), t => {
        const d = JSON.parse(t); let n = 0; const links = d.atlasItems?.links || {};
        for (const b of Object.values(d.books || {})) for (const x of b?.items || []) { const e = now.get(this.card({ links }, x)); if (e && contentOf(e) !== contentOf(x)) { links[x.id] = this.card({ links }, x).item_id; Object.assign(x, JSON.parse(JSON.stringify(e))); n++; } }
        if (!n) return t; d.atlasItems = { v: 1, links }; return JSON.stringify(d, null, 2) + '\n';
      });
    }
  }
  /** Table Atlas reads for its own item search and its random tables. Made once per collection; after that only its formulas are kept up to date. */
  async table(collection) {
    const path = `${COLLECTIONS}/${collection}/${TABLE}`, key = collection + '|' + LANG; if (this.based.has(key)) return;
    const es = LANG === 'es', map = (k, vs) => vs.reduceRight((r, v) => (ES[v] && ES[v] !== v ? `if(${k}=="${v}","${ES[v]}",${r})` : r), k), other = 'name_' + LANG;
    const want = { filters: { and: [`file.inFolder("${COLLECTIONS}/${collection}")`, `note["${MARK}"] == true`] },
      formulas: { type: es ? map('type', TYPES) : 'type', rarity: 'if(magic,rarity,"")', price: es ? 'if(price,price.toString().replace(" PP"," ppt").replace(" SP"," pp").replace(" GP"," po").replace(" EP"," pe").replace(" CP"," pc"),"")' : 'price', description: 'summary', shown: `if(${other},${other},name)` },
      properties: { 'formula.type': { displayName: T('Type') }, 'formula.rarity': { displayName: T('Rarity') }, 'formula.price': { displayName: T('Price') }, 'formula.description': { displayName: T('Description') }, 'formula.shown': { displayName: T('Item') } },
      views: [{ type: 'table', name: 'Items', order: ['file.name', 'formula.type', 'formula.rarity', 'formula.price', 'formula.description'] }] };
    const f = this.app.vault.getFileByPath(path);
    if (!f) await this.app.vault.create(path, stringifyYaml(want)); else { const t = await this.app.vault.read(f); let d = null; try { d = parseYaml(t); } catch { return; } if (d && typeof d === 'object') { d.formulas = Object.assign({}, d.formulas, want.formulas); d.properties = Object.assign({}, d.properties, want.properties); const y = stringifyYaml(d); if (y !== t) await this.app.vault.modify(f, y); } }
    const a = this.app.plugins.plugins['atlas-vtt']?.widgetSyncService?.collectionWidgets?.assets;
    if (typeof a?.updateCollectionSettings === 'function' && a.metadata) { const l = a.getCollectionSettings(collection)?.lootBases || []; if (!l.includes(path)) await a.updateCollectionSettings(collection, { lootBases: [...l, path] }); }
    else { const c = this.app.vault.getFileByPath(`${COLLECTIONS}/${collection}/collection.json`); if (c) await this.app.vault.process(c, t => { const d = JSON.parse(t), l = d.settings?.lootBases || []; if (l.includes(path)) return t; d.settings = Object.assign({}, d.settings, { lootBases: [...l, path] }); return JSON.stringify(d, null, 2); }); }
    this.based.add(key);
  }
}

/* ----------------------------------------------------------------- panel */

const el = (parent, tag, cls, text, attr) => parent.createEl(tag, { cls, text: text === undefined || text === null ? undefined : String(text), attr });
function button(parent, icon, text, cls, fn, title) {
  const b = el(parent, 'button', 'ifa-btn ' + (cls || ''), undefined, { type: 'button' });
  if (icon) setIcon(b.createSpan({ cls: 'ifa-ico' }), icon); if (text) b.createSpan({ text }); if (title) b.setAttribute('aria-label', title);
  b.addEventListener('click', e => { e.preventDefault(); fn(e); }); return b;
}

class ItemsPanel extends Component {
  constructor(plugin, side, main, close, collection) {
    super();
    Object.assign(this, { plugin, app: plugin.app, catalog: plugin.catalog, books: plugin.books, side, main, closeManager: close });
    const m = plugin.memory, only = m.edit && plugin.catalog.path(m.edit); this.f = Object.assign({ group: 'all', rarity: '', attunement: false, text: '', sort: 'name', down: false }, m.filters);
    const cs = this.catalog.collections(), named = cs.find(c => c.name === collection || c.id === collection);
    this.toEdit = only; m.edit = null; this.collection = only?.collection || (named || cs.find(c => c.id === m.collection) || cs[0])?.id || null;
    this.sel = m.sel || null; this.who = m.who || null; this.giving = null; this.line = null; this.mode = 'view';
  }
  onload() {
    this.main.empty(); this.side.empty(); this.main.addClass('ifa-panel'); this.side.addClass('ifa-side');
    this.drawBar();
    const zone = el(this.main, 'div', 'ifa-zone'); this.left = el(zone, 'div', 'ifa-left');
    this.top = el(this.left, 'div', 'ifa-top'); this.head = el(this.left, 'div', 'ifa-row ifa-head');
    this.listEl = el(this.left, 'div', 'ifa-list', undefined, { tabindex: '0', role: 'listbox', 'aria-label': T('Items') });
    this.det = el(zone, 'div', 'ifa-detail');
    this.listEl.addEventListener('click', e => { const f = e.target.closest('.ifa-item'); if (!f) return; const more = e.target.closest('.ifa-more'); if (more) { this.giveOne(f.dataset.path, more); return; } if (e.target.closest('.ifa-step, select')) return; if (this.who) this.pickLine(f.dataset.key); else this.pick(f.dataset.path); });
    this.listEl.addEventListener('dblclick', e => { const f = e.target.closest('.ifa-item'); if (f?.dataset.path && !e.target.closest('button, select')) this.openNote(f.dataset.path); });
    const a = () => this.refresh(), b = () => { this.drawSide(); this.drawTop(); if (this.mode === 'view') { if (this.who) { this.drawList(); this.drawDetail(); } else if (!this.current()) this.drawDetail(); } };
    this.catalog.listeners.add(a); this.books.listeners.add(b); this.register(() => { this.catalog.listeners.delete(a); this.books.listeners.delete(b); });
    this.refresh(); if (this.toEdit) this.edit(this.toEdit);
  }
  onunload() { window.clearTimeout(this.toastTimer); Object.assign(this.plugin.memory, { filters: this.f, sel: this.sel, who: this.who, collection: this.collection }); this.main.empty(); this.side.empty(); }

  drawBar() {
    const b = el(this.main, 'div', 'ifa-bar'), c = el(b, 'label', 'ifa-search'); setIcon(c.createSpan({ cls: 'ifa-ico' }), 'search');
    this.input = el(c, 'input', '', undefined, { type: 'search', placeholder: T('Search items…'), 'aria-label': T('Search items…'), spellcheck: 'false' }); this.input.value = this.f.text;
    let t; this.input.addEventListener('input', () => { window.clearTimeout(t); t = window.setTimeout(() => { this.f.text = this.input.value; this.drawList(true); }, 80); }); this.register(() => window.clearTimeout(t));
    const sel = (cls, ops, val, label, fn) => { const s = el(b, 'select', 'dropdown ' + cls, undefined, { 'aria-label': label }); ops.forEach(([v, x]) => el(s, 'option', '', x, { value: v })); s.value = val; s.addEventListener('change', () => fn(s.value)); return s; };
    this.narrow = sel('ifa-narrow', [], '', T('Kind of item or character'), v => (v.startsWith('who:') ? this.pickWho(v.slice(4)) : this.pickGroup(v)));
    this.raritySel = sel('', [['', T('Any rarity')], ...RARITIES.map(r => [r, upper(T(r))])], this.f.rarity, T('Rarity'), v => { this.f.rarity = v; this.drawList(true); });
    const s = el(b, 'label', 'ifa-check'), ch = el(s, 'input', '', undefined, { type: 'checkbox' }); ch.checked = this.f.attunement; s.createSpan({ text: T('Needs attunement') }); ch.addEventListener('change', () => { this.f.attunement = ch.checked; this.drawList(true); });
    button(b, 'plus', T('New item'), 'mod-cta', () => this.edit(null));
  }
  clearFilters() { Object.assign(this.f, { group: 'all', rarity: '', attunement: false, text: '' }); this.main.querySelector('.ifa-bar')?.remove(); this.drawBar(); this.main.prepend(this.main.lastElementChild); }
  setText(s) { this.f.text = s; this.input.value = s; }
  /** With unsaved changes it warns once, and the second time lets go. */
  hold() { if (this.mode !== 'edit' || !this.dirty || this.dropping) { this.mode = 'view'; this.dirty = this.dropping = false; return false; } this.dropping = true; this.say(T('You have unsaved changes. Save them, or click again to discard them.')); return true; }
  pickGroup(id) { if (this.hold()) { this.drawSide(); return; } this.f.group = id; if (this.who) { this.who = this.line = null; this.setText(''); } this.refresh(true); }
  pickWho(id) { if (this.hold()) { this.drawSide(); return; } this.who = id; this.giving = this.line = this.sel = null; this.setText(''); this.refresh(true); }
  pickCollection(id) { if (this.hold()) { this.drawSide(); return; } this.collection = id; this.sel = null; this.refresh(true); }
  giveTo(id) { this.giving = id; this.who = this.line = this.sel = null; this.f.group = 'all'; this.setText(''); this.refresh(true); this.input.focus(); }
  async attempt(fn) { try { await fn(); return true; } catch (e) { console.error('Items for Atlas', e); this.say(e.message); return false; } }
  async giveOne(path, b) { const o = this.catalog.path(path), w = this.books.owner(this.giving); if (!o || !w) return; const n = (+b.dataset.n || 0) + 1; b.dataset.n = n; b.setText('+' + n); b.addClass('ifa-given'); if (!(await this.attempt(() => this.books.give(w, o)))) { b.dataset.n = n - 1; b.setText(n > 1 ? '+' + (n - 1) : '+'); if (n < 2) b.removeClass('ifa-given'); } }
  refresh(up) {
    if (this.books.campaigns.length) { if (this.who && !this.books.owner(this.who)) this.who = this.line = null; if (this.giving && !this.books.owner(this.giving)) this.giving = null; }
    this.drawSide(); this.drawList(up); if (this.mode === 'view') this.drawDetail();
  }
  drawSide() {
    const l = this.side, all = this.catalog.of(this.collection), cs = this.catalog.collections(), y = l.scrollTop; l.empty();
    el(l, 'div', 'ifa-side-title', T('Collection'));
    const s = el(l, 'select', 'dropdown ifa-collection', undefined, { 'aria-label': T('Collection') }); cs.forEach(c => el(s, 'option', '', c.name, { value: c.id })); s.value = this.collection || ''; s.addEventListener('change', () => this.pickCollection(s.value));
    el(l, 'div', 'ifa-side-title', T('Items')); const nav = el(l, 'div', 'ifa-groups');
    for (const [id, name, icon, fn] of GROUPS) { const on = !this.who && this.f.group === id, b = button(nav, icon, T(name), 'ifa-group' + (on ? ' ifa-on' : ''), () => this.pickGroup(id)); if (on) b.setAttribute('aria-current', 'true'); b.createSpan({ cls: 'ifa-num', text: String(all.filter(fn).length) }); }
    const camps = this.books.campaigns, many = camps.length > 1;
    el(l, 'div', 'ifa-side-title', T('Inventories'));
    if (!camps.length) el(l, 'p', 'ifa-note', T('Create a campaign in Atlas to see the inventories of its characters.'));
    for (const c of camps) {
      if (many) el(l, 'div', 'ifa-side-camp', c.name); const np = el(l, 'div', 'ifa-groups');
      for (const w of c.owners) { const on = this.who === w.id, b = button(np, w.party ? 'users' : 'user', this.books.label(w), 'ifa-group' + (on ? ' ifa-on' : ''), () => this.pickWho(w.id)); if (on) b.setAttribute('aria-current', 'true'); const src = !w.party && this.picture(w.token.image); if (src) { const i = b.querySelector('.ifa-ico'); i.empty(); el(i, 'img', '', undefined, { src, alt: '' }); } b.createSpan({ cls: 'ifa-num', text: String((this.book(w).items || []).length) }); }
      for (const t of c.missing) { const b = button(np, 'user-plus', t.name, 'ifa-group ifa-missing', () => this.attempt(async () => { await this.books.addPlayer(c, t); this.toast(T('{0} now has a player, and an inventory.', t.name)); }), T('{0} has no player in this campaign, so Atlas shows no inventory. Click to create one.', t.name)); b.createSpan({ cls: 'ifa-num', text: T('no player') }); }
      if (!c.owners.length && !c.missing.length) el(l, 'p', 'ifa-note', T('No characters yet. Mark a token as a player character, or add players to the campaign.'));
    }
    l.scrollTop = y;
    const n = this.narrow; n.empty(); GROUPS.forEach(g => el(n, 'option', '', T(g[1]), { value: g[0] })); if (this.books.owners().length) { const og = el(n, 'optgroup', '', undefined, { label: T('Inventories') }); this.books.owners().forEach(w => el(og, 'option', '', this.books.label(w), { value: 'who:' + w.id })); } n.value = this.who ? 'who:' + this.who : this.f.group;
  }
  book(w) { return this.books.book(w); }
  picture(path) { const f = path && this.app.vault.getFileByPath(path); return f ? this.app.vault.getResourcePath(f) : null; }
  filtered() {
    const g = GROUPS.find(x => x[0] === this.f.group) || GROUPS[0], q = plain(this.f.text).split(/\s+/).filter(Boolean), joined = q.join(' '), s = this.f.down ? -1 : 1, num = (a, b) => (a == null ? (b == null ? 0 : 1) : b == null ? -1 : (a - b) * s), byName = (a, b) => nameOf(a).localeCompare(nameOf(b), LANG);
    const r = this.catalog.of(this.collection).filter(o => g[3](o) && (!this.f.rarity || o.rarity === this.f.rarity) && (!this.f.attunement || o.attunement) && q.every(w => o.search.includes(w)));
    const cmp = { name: (a, b) => byName(a, b) * s, stats: (a, b) => { const x = statsOf(a), y = statsOf(b); return !x ? (y ? 1 : 0) : !y ? -1 : x.localeCompare(y, LANG, { numeric: true }) * s; }, rarity: (a, b) => num(a.magic ? RARITIES.indexOf(a.rarity) : null, b.magic ? RARITIES.indexOf(b.rarity) : null), price: (a, b) => num(a.gp, b.gp), weight: (a, b) => num(a.lb, b.lb) }[this.f.sort];
    const near = o => { const n = plain(nameOf(o)); return !joined ? 0 : n === joined ? 0 : n.startsWith(joined) ? 1 : q.every(w => o.searchName.includes(w)) ? 2 : 3; };
    return r.map(o => [near(o), o]).sort((a, b) => a[0] - b[0] || cmp(a[1], b[1]) || byName(a[1], b[1])).map(x => x[1]);
  }
  badge(parent, o, cls) {
    const b = el(parent, 'div', 'ifa-badge ' + (cls || '')), text = initials(nameOf(o)); b.dataset.type = slug(o.type); if (o.magic && o.rarity) b.dataset.rarity = slug(o.rarity);
    const src = this.catalog.image(o); if (src) { const i = el(b, 'img', '', undefined, { src, alt: '', loading: 'lazy', draggable: 'false' }); i.addEventListener('error', () => { i.remove(); b.setText(text); }); } else b.setText(text); return b;
  }
  rarity(parent, o) { if (!o.magic) return; const e = parent.createSpan({ cls: 'ifa-rarity', text: upper(T(o.rarity)) }); e.dataset.rarity = slug(o.rarity); }
  /** Strip above the list: who is being given items, or whose inventory this is. */
  drawTop() {
    const t = this.top, focus = t.contains(t.ownerDocument.activeElement) && t.ownerDocument.activeElement.dataset.focus; t.empty(); this.main.toggleClass('ifa-bag', !!this.who); this.left.toggleClass('ifa-giving', !!this.giving && !this.who);
    this.input.placeholder = this.who ? T('Search the inventory…') : T('Search items…');
    const g = !this.who && this.giving && this.books.owner(this.giving);
    if (g) { const f = el(t, 'div', 'ifa-strip'); el(f, 'span', '', T('Press + to give an item to {0}', this.books.label(g))); button(f, 'check', T('Done'), 'mod-cta', () => this.pickWho(g.id)); return; }
    const w = this.who && this.books.owner(this.who); if (!w) return;
    const f = el(t, 'div', 'ifa-who'), n = el(f, 'div', 'ifa-who-name'); el(n, 'h3', '', this.books.label(w)); el(n, 'div', 'ifa-sub', w.party ? T('Shared by the whole party of {0}', w.camp.name) : [w.camp.name, w.player].filter(Boolean).join(' · '));
    const b = el(f, 'div', 'ifa-inline'); button(b, 'plus', T('Add items'), 'mod-cta', () => this.giveTo(w.id)); if (w.token?.sheet) button(b, 'file-text', T('Open sheet'), '', () => this.openNote(w.token.sheet));
    const d = el(t, 'div', 'ifa-facts'), ls = this.books.lines(w), fact = (k, v) => { const x = el(d, 'span'); x.createSpan({ cls: 'ifa-label', text: k }); x.createSpan({ text: v }); };
    fact(T('Units'), T('{0} of {1}', ls.reduce((s, x) => s + x.ids.length, 0), MAX_ITEMS)); fact(T('Weight'), showLb(ls.reduce((s, x) => s + x.lb, 0)));
    this.drawPurse(d, w); if (focus) t.querySelector(`[data-focus="${focus}"]`)?.focus();
  }
  drawPurse(d, w) {
    const purse = (this.book(w).purse || []).map(c => ({ name: c.name, amount: c.amount })), box = el(d, 'span', 'ifa-purse'); box.createSpan({ cls: 'ifa-label', text: T('Money') });
    const save = () => this.attempt(() => this.books.purse(w, purse));
    purse.forEach((c, i) => {
      const l = el(box, 'label', 'ifa-coin'), n = el(l, 'input', '', undefined, { type: 'number', min: '0', max: '1000000000', 'aria-label': T('Amount of {0}', c.name) }); n.value = c.amount; n.dataset.focus = 'coin' + i; l.createSpan({ text: c.name });
      n.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); n.blur(); } }); n.addEventListener('change', () => { const v = Math.max(0, Math.floor(+n.value || 0)); if (v !== c.amount) { c.amount = v; save(); } });
    });
    const left = Object.keys(COINS).reverse().filter(c => !purse.some(p => [coinOf(p.name), coinOf(p.name, 'en')].includes(c) || plain(p.name) === plain(coinName(c)))).map(c => coinName(c));
    if (purse.length < 6 && left.length) { const s = el(box, 'select', 'dropdown', undefined, { 'aria-label': T('Add a coin') }); el(s, 'option', '', '+', { value: '' }); left.forEach(c => el(s, 'option', '', c, { value: c })); s.addEventListener('change', () => { if (s.value) { purse.push({ name: s.value, amount: 0 }); save(); } }); }
  }
  drawList(up) {
    this.head.empty(); this.drawTop(); if (this.who) { this.drawBag(up); return; }
    this.head.createSpan();
    for (const [k, t] of COLUMNS) { const on = this.f.sort === k, b = button(this.head, '', T(t), 'ifa-col ifa-c-' + k + (on ? ' ifa-on' : ''), () => { if (this.f.sort === k) this.f.down = !this.f.down; else { this.f.sort = k; this.f.down = false; } this.drawList(true); }); if (on) { setIcon(b.createSpan({ cls: 'ifa-ico' }), this.f.down ? 'chevron-down' : 'chevron-up'); b.setAttribute('aria-sort', this.f.down ? 'descending' : 'ascending'); } }
    const r = (this.visible = this.filtered()), L = this.listEl, y = L.scrollTop; L.empty();
    if (!r.length) {
      const v = el(L, 'div', 'ifa-empty'), any = this.catalog.of(this.collection).length;
      if (!this.collection) { el(v, 'p', '', T('Create a collection in Atlas first. Your items are saved in it.')); return; }
      if (any) { el(v, 'p', '', T('No items match these filters.')); button(v, 'x', T('Clear filters'), '', () => { this.clearFilters(); this.refresh(true); }); }
      else { setIcon(el(v, 'div', 'ifa-empty-ico'), 'package-open'); el(v, 'h3', '', T('No items in this collection yet')); el(v, 'p', '', T('Create weapons, potions, treasures or anything else, and give them to your players.')); button(v, 'plus', T('Create the first item'), 'mod-cta', () => this.edit(null)); }
      return;
    }
    const frag = L.ownerDocument.createDocumentFragment();
    for (const o of r) {
      const on = o.path === this.sel, f = frag.createEl('div', { cls: 'ifa-row ifa-item' + (on ? ' ifa-sel' : ''), attr: { role: 'option', 'aria-selected': String(on) } }); f.dataset.path = o.path; this.badge(f, o);
      const n = el(f, 'div', 'ifa-c-name'), t = el(n, 'div', 'ifa-name'); t.createSpan({ text: nameOf(o) }); if (o.attunement) setIcon(t.createSpan({ cls: 'ifa-ico ifa-att', attr: { 'aria-label': T('Requires attunement') } }), 'link');
      el(n, 'div', 'ifa-sub', kindOf(o)); el(f, 'div', 'ifa-c-stats', statsOf(o)); this.rarity(el(f, 'div', 'ifa-c-rarity'), o); el(f, 'div', 'ifa-c-price', showPrice(o.price)); el(f, 'div', 'ifa-c-weight', showWeight(o.weight));
      if (this.giving) button(f, '', '+', 'ifa-more', () => {}, T('Give {0}', nameOf(o)));
    }
    L.append(frag); L.scrollTop = up ? 0 : y;
  }
  drawBag(up) {
    const w = this.books.owner(this.who), L = this.listEl, y = L.scrollTop, focus = L.contains(L.ownerDocument.activeElement) ? L.ownerDocument.activeElement.dataset.focus : null;
    for (const [k, x] of [['', ''], ['name', 'Item'], ['count', 'Quantity'], ['worn', 'Worn'], ['weight', 'Weight']]) el(this.head, 'span', 'ifa-title' + (k ? ' ifa-c-' + k : ''), x && T(x));
    L.empty(); this.visible = []; if (!w) return;
    const all = this.books.lines(w), q = plain(this.f.text).split(/\s+/).filter(Boolean), r = (this.visible = all.filter(x => q.every(k => plain(x.name + ' ' + x.item.name + ' ' + (x.item.type || '') + ' ' + (x.o?.search || '')).includes(k))));
    if (!r.length) { const v = el(L, 'div', 'ifa-empty'); el(v, 'p', '', all.length ? T('Nothing here matches the search.') : T('This inventory is empty.')); if (!all.length) button(v, 'plus', T('Add items'), 'mod-cta', () => this.giveTo(w.id)); return; }
    const frag = L.ownerDocument.createDocumentFragment(), act = this.currentLine(), slots = this.books.slots(w);
    for (const x of r) {
      const on = x === act || x.key === act?.key, f = frag.createEl('div', { cls: 'ifa-row ifa-item' + (on ? ' ifa-sel' : ''), attr: { role: 'option', 'aria-selected': String(on) } }); f.dataset.key = x.key; if (x.o) f.dataset.path = x.o.path;
      this.badge(f, x.o || { name: x.item.name, type: 'Gear' }); const n = el(f, 'div', 'ifa-c-name'), t = el(n, 'div', 'ifa-name'); t.createSpan({ text: x.name }); if (x.o?.attunement) setIcon(t.createSpan({ cls: 'ifa-ico ifa-att', attr: { 'aria-label': T('Requires attunement') } }), 'link');
      el(n, 'div', 'ifa-sub', x.o ? [kindOf(x.o), statsOf(x.o)].filter(Boolean).join(' · ') : x.item.type || T('Written by hand'));
      const c = el(f, 'div', 'ifa-c-count ifa-step'), step = (icon, by, label) => { const b = button(c, icon, '', '', () => this.attempt(() => this.books.count(w, x, by)), label); b.dataset.focus = x.key + icon; return b; };
      step('minus', -1, T('One less of {0}', x.name)).disabled = x.ids.length < 2; el(c, 'span', '', x.ids.length); step('plus', 1, T('One more of {0}', x.name));
      const cell = el(f, 'div', 'ifa-c-worn'); if (!w.party) this.slotSelect(cell, w, x, slots);
      el(f, 'div', 'ifa-c-weight', x.lb ? showLb(x.lb) : '');
    }
    L.append(frag); L.scrollTop = up ? 0 : y; if (focus) (L.querySelector(`[data-focus="${CSS.escape(focus)}"]:not(:disabled)`) || L).focus({ preventScroll: true });
  }
  slotSelect(parent, w, x, slots) {
    const s = el(parent, 'select', 'dropdown', undefined, { 'aria-label': T('Where {0} is worn', x.name) }); el(s, 'option', '', T('In the bag'), { value: '' }); const best = slotsFor(x.o), first = slots.filter(y => best.includes(y[0]));
    [...first, ...slots.filter(y => !best.includes(y[0]))].forEach(([k, n]) => el(s, 'option', '', n, { value: k })); s.value = x.slot || ''; s.dataset.focus = x.key + 'slot';
    s.addEventListener('change', () => this.attempt(async () => { const id = x.ids[0]; await this.books.wear(w, x, s.value || null); this.follow(id); })); return s;
  }
  /** Keeps a unit selected when it moves to another line. */
  follow(id) { const x = this.who && this.books.lines(this.books.owner(this.who)).find(y => y.ids.includes(id)); this.line = x ? { key: x.key, id } : null; this.drawList(); this.drawDetail(); }
  currentLine() { const w = this.line && this.who && this.books.owner(this.who); if (!w) return null; const ls = this.books.lines(w); return ls.find(x => x.ids.includes(this.line.id)) || ls.find(x => x.key === this.line.key) || null; }
  mark(attr, value, into) { this.listEl.querySelectorAll('.ifa-item').forEach(f => { const s = f.dataset[attr] === value; f.toggleClass('ifa-sel', s); f.setAttribute('aria-selected', String(s)); if (s && into) f.scrollIntoView({ block: 'nearest' }); }); }
  pickLine(key, into) { const x = this.visible.find(y => y.key === key); if (!x || this.hold()) return; this.line = { key, id: x.ids[0] }; this.mark('key', key, into); this.drawDetail(); }
  pick(path, into) { if (this.hold()) return; this.sel = path; this.mark('path', path, into); this.drawDetail(); }
  move(d) { const v = this.visible || []; if (!v.length) return; const i = this.who ? v.findIndex(x => x.key === this.currentLine()?.key) : v.findIndex(o => o.path === this.sel), x = v[Math.max(0, Math.min(v.length - 1, i < 0 ? 0 : i + d))]; if (this.who) this.pickLine(x.key, true); else this.pick(x.path, true); }
  current() { return this.sel ? this.catalog.path(this.sel) : null; }
  async openNote(path) { const f = this.app.vault.getAbstractFileByPath(path); if (!(f instanceof TFile)) return; this.closeManager?.(); await this.app.workspace.getLeaf('tab').openFile(f); }
  /** Short message inside the panel: Atlas' window covers the notices of Obsidian. */
  toast(text) { this.toastEl?.remove(); const t = (this.toastEl = el(this.main, 'div', 'ifa-toast', text, { role: 'status' })); window.clearTimeout(this.toastTimer); this.toastTimer = window.setTimeout(() => t.remove(), 3500); }
  say(text, good) { const a = this.det.querySelector('.ifa-alert'); if (a) { a.setText(text); a.toggleClass('ifa-good', !!good); a.removeAttribute('hidden'); a.scrollIntoView({ block: 'nearest' }); } else this.toast(text); }

  /* --- card --- */
  dropView() { if (this.view) this.removeChild(this.view); this.view = null; }
  async drawDetail() {
    const d = this.det, turn = (this.turn = (this.turn || 0) + 1), w = this.who && this.books.owner(this.who), x = w && this.currentLine(), o = w ? x?.o : this.current(), shown = w ? this.who + '|' + (x?.key || '') : this.sel, y = this.drawn === shown ? d.scrollTop : 0; this.drawn = shown;
    let note = null; if (o) try { note = await this.catalog.read(o); } catch { /* the note has just been deleted */ }
    if (turn !== this.turn || this.mode !== 'view') return;
    this.dropView(); d.empty(); d.removeClass('ifa-editing');
    if (w ? !x : !o) { el(d, 'div', 'ifa-empty', T('Choose an item to see its card.')); return; }
    const c = el(d, 'div', 'ifa-card-head'), t = o || { name: x.item.name, type: 'Gear' }; this.badge(c, t, 'ifa-big'); const h = el(c, 'div', 'ifa-card-title'); el(h, 'h3', '', o ? nameOf(o) : x.item.name); el(h, 'div', 'ifa-sub', o ? [kindOf(o), o.magic && upper(T(o.rarity))].filter(Boolean).join(' · ') : x.item.type || T('Written by hand'));
    if (w) this.lineActions(d, w, x); else this.itemActions(d, o);
    const dl = rows => { if (!rows.length) return; const l = el(d, 'dl', 'ifa-data'); for (const [k, v] of rows) { el(l, 'dt', '', k); el(l, 'dd', '', v); } };
    if (!o) { dl([...(x.item.price ? [[T('Price'), x.item.price]] : []), ...(x.item.properties || []).map(p => [p.label, p.value])]); el(d, 'p', 'ifa-md', x.item.description || ''); return; }
    const from = o.variant_of && this.app.metadataCache.getFirstLinkpathDest(String(o.variant_of).replace(/^\[\[|\]\]$/g, ''), o.path), base = from && this.catalog.path(from.path); dl([...facts(o), ...(o.variant_of ? [[T('Variant of'), base ? nameOf(base) : String(o.variant_of).replace(/^\[\[|\]\]$/g, '')]] : [])]);
    const md = el(d, 'div', 'ifa-md markdown-rendered'); this.view = this.addChild(new Component()); await MarkdownRenderer.render(this.app, note ? textFor(note, o) : '', md, o.path, this.view);
    md.addEventListener('click', e => { const a = e.target.closest('a.internal-link'); if (!a) return; e.preventDefault(); e.stopPropagation(); this.closeManager?.(); this.app.workspace.openLinkText(a.dataset.href || a.getAttribute('href'), o.path, 'tab'); });
    d.scrollTop = y;
  }
  /** “Who” and “how many”, with a button. */
  chooser(d, owners, max, label, icon, fn) {
    const c = el(d, 'div', 'ifa-give ifa-inline', undefined, { hidden: '' }), s = el(c, 'select', 'dropdown', undefined, { 'aria-label': T('Character') }), camps = [...new Set(owners.map(w => w.camp))];
    for (const k of camps) { const g = camps.length > 1 ? el(s, 'optgroup', '', undefined, { label: k.name }) : s; owners.filter(w => w.camp === k).forEach(w => el(g, 'option', '', this.books.label(w), { value: w.id })); }
    if (owners.some(w => w.id === this.plugin.memory.last)) s.value = this.plugin.memory.last;
    const n = el(c, 'input', '', undefined, { type: 'number', min: '1', max: String(max), 'aria-label': T('Quantity') }); n.value = '1';
    button(c, icon, label, 'mod-cta', async () => { const v = Math.floor(+n.value || 0), w = this.books.owner(s.value); if (!w || v < 1 || v > max) { this.say(T('Write a quantity from 1 to {0}.', max)); return; } this.plugin.memory.last = w.id; await fn(w, v, c); });
    return c;
  }
  toggle(c) { if (c.hasAttribute('hidden')) { c.removeAttribute('hidden'); c.querySelector('select').focus(); } else c.setAttribute('hidden', ''); }
  itemActions(d, o) {
    const b = el(d, 'div', 'ifa-actions'), ws = this.books.owners(); let give = null;
    if (ws.length) button(b, 'gift', T('Give to…'), 'mod-cta', () => this.toggle(give));
    button(b, 'pencil', T('Edit'), '', () => this.edit(o)); button(b, 'copy-plus', T('Variant'), '', () => this.edit(o, true), T('Create a new item from this one')); button(b, 'file-text', T('Open note'), '', () => this.openNote(o.path));
    this.twice(b, 'trash-2', T('Delete'), T('Are you sure?'), async () => { await this.app.fileManager.trashFile(o.file); this.sel = null; this.toast(T('Item moved to the trash.')); });
    if (ws.length) give = this.chooser(d, ws, MAX_ITEMS, T('Give'), 'plus', async (w, n, c) => { if (await this.attempt(() => this.books.give(w, o, n))) { c.setAttribute('hidden', ''); this.say(T('{0} × {1} in the inventory of {2}.', n, nameOf(o), this.books.label(w)), true); } });
    el(d, 'div', 'ifa-alert', '', { hidden: '' });
  }
  lineActions(d, w, x) {
    const b = el(d, 'div', 'ifa-actions'), rest = w.camp.owners.filter(y => y.id !== w.id), open = this.books.slots(w).map(s => s[0]), taken = new Set((this.book(w).equipped || []).map(e => e.slot)), fit = slotsFor(x.o).filter(s => open.includes(s)); let to = null;
    if (x.slot) button(b, 'package', T('Take off'), 'mod-cta', () => this.attempt(async () => { await this.books.wear(w, x, null); this.follow(x.ids[0]); }));
    else if (!w.party && fit.length) button(b, 'shirt', T('Equip'), 'mod-cta', () => this.attempt(async () => { await this.books.wear(w, x, fit.find(s => !taken.has(s)) || fit[0]); this.follow(x.ids[0]); }));
    if (rest.length) button(b, 'arrow-right-left', T('Pass to…'), '', () => this.toggle(to));
    if (x.o) button(b, 'file-text', T('Open note'), '', () => this.openNote(x.o.path));
    this.twice(b, 'trash-2', T('Remove'), T('Remove from the inventory?'), async () => { await this.books.remove(w, x); this.line = null; this.drawList(); this.drawDetail(); });
    if (rest.length) to = this.chooser(d, rest, x.ids.length, T('Pass'), 'arrow-right', (z, n) => this.attempt(async () => { await this.books.move(w, x, z, n); this.toast(T('{0} × {1} in the inventory of {2}.', n, x.name, this.books.label(z))); this.follow(x.ids[0]); }));
    el(d, 'div', 'ifa-alert', '', { hidden: '' });
  }
  twice(parent, icon, text, ask, fn) {
    let ready = false, t; const b = button(parent, icon, text, '', async () => {
      if (!ready) { ready = true; b.addClass('mod-warning'); b.lastElementChild.setText(ask); t = window.setTimeout(() => { ready = false; b.removeClass('mod-warning'); b.lastElementChild.setText(text); }, 4000); return; }
      window.clearTimeout(t); b.disabled = true; if (!(await this.attempt(fn))) b.disabled = false; });
    this.register(() => window.clearTimeout(t)); return b;
  }

  /* --- create, vary and edit --- */
  async edit(o, variant) {
    if (this.hold()) return; if (!this.collection) return;
    const v = {}, text = { en: '', es: '' }; this.dropView(); this.turn = (this.turn || 0) + 1; if (o) { Object.assign(text, (await this.catalog.read(o)).text); for (const k of KEYS) if (o[k] !== undefined) v[k] = Array.isArray(o[k]) ? [...o[k]] : o[k]; }
    this.mode = 'edit'; this.dirty = this.dropping = false; this.drawn = null;
    // The main boxes hold the language on screen, unless the item only exists in the other one.
    const main = !o || o.language === LANG || o['name_' + LANG] || text[LANG] ? LANG : o.language, second = otherLang(main), names = { [v.language || LANG]: v.name || '', [otherLang(v.language || LANG)]: v['name_' + otherLang(v.language || LANG)] || '' };
    if (!o) { const g = { weapons: 'Weapon', armor: 'Armor', tools: 'Tool', potions: 'Potion', magic: 'Wondrous Item', mounts: 'Mount', services: 'Service' }[this.f.group]; Object.assign(v, { type: g || 'Gear', magic: ['magic', 'potions'].includes(this.f.group), rarity: 'common' }); names[main] = this.f.text && !this.visible?.length ? this.f.text : ''; }
    if (variant) { delete v.item_id; v.variant_of = `[[${o.file.basename}]]`; for (const l of ['en', 'es']) if (names[l]) names[l] += l === 'es' ? ' (variante)' : ' (variant)'; }
    this.form({ v, names, text, main, second, file: o && !variant ? o.file : null, title: !o ? T('New item') : variant ? T('Variant of {0}', nameOf(o)) : T('Edit {0}', nameOf(o)) });
  }
  form({ v, names, text, main, second, file, title }) {
    const d = this.det; d.empty(); d.addClass('ifa-editing'); d.scrollTop = 0; const form = el(d, 'form', 'ifa-form', undefined, { novalidate: '' }); el(form, 'h3', '', title);
    const ref = {}, blocks = [], soil = () => { this.dirty = true; this.dropping = false; }, box = (p, label, cls) => { const l = el(p, 'label', 'ifa-field ' + (cls || '')); el(l, 'span', 'ifa-label', label); return l; };
    const input = (p, k, label, ph, value, cls) => { const i = el(box(p, label, cls), 'input', '', undefined, { type: 'text', placeholder: ph || '', spellcheck: 'false' }); i.value = value ?? (Array.isArray(v[k]) ? v[k].join(', ') : v[k] ?? ''); i.addEventListener('input', soil); return (ref[k] = i); };
    const select = (p, k, label, ops, cls, shown = x => upper(T(x))) => { const s = el(box(p, label, cls), 'select', 'dropdown'); ops.forEach(x => el(s, 'option', '', x === '' ? '—' : shown(x), { value: x })); if (v[k] && !ops.includes(String(v[k]))) el(s, 'option', '', String(v[k]), { value: String(v[k]) }); s.value = v[k] ? String(v[k]) : ops[0]; s.addEventListener('change', () => { soil(); look(); }); return (ref[k] = s); };
    const check = (p, k, label) => { const l = el(p, 'label', 'ifa-check'), i = el(l, 'input', '', undefined, { type: 'checkbox' }); i.checked = v[k] === true; l.createSpan({ text: label }); i.addEventListener('change', () => { soil(); look(); }); return (ref[k] = i); };
    const block = (when, cls) => { const g = el(form, 'div', 'ifa-grid ' + (cls || '')); blocks.push([g, when]); return g; }, is = (...t) => t.includes(ref.type.value), armed = () => is('Weapon', 'Staff', 'Rod');

    const g1 = block(() => true); input(g1, 'name', T('Name'), T('The only thing you must fill in'), names[main], 'ifa-wide'); select(g1, 'type', T('Type'), TYPES);
    const sub = input(g1, 'subtype', T('Subtype'), T('Optional')), dl = el(g1, 'datalist'); dl.id = 'ifa-' + hex(4); sub.setAttribute('list', dl.id); if (v.subtype) sub.value = T(v.subtype);
    const g2 = block(() => true, 'ifa-row-checks'); check(g2, 'magic', T('Magic')); check(g2, 'consumable', T('Used up when used'));
    const g3 = block(() => ref.magic.checked); select(g3, 'rarity', T('Rarity'), RARITIES); check(g3, 'attunement', T('Requires attunement')); const by = input(g3, 'attunement_by', T('Who can attune to it'), T('Anyone'), undefined, 'ifa-wide').parentElement;
    const g4 = block(armed); input(g4, 'damage', T('Damage'), '1d8'); select(g4, 'damage_type', T('Damage type'), ['', ...DAMAGES]); input(g4, 'versatile_damage', T('Damage with two hands'), '1d10'); input(g4, 'range', T('Range'), '5 ft.');
    const pf = el(g4, 'div', 'ifa-field ifa-wide'); el(pf, 'span', 'ifa-label', T('Properties')); const pc = el(pf, 'div', 'ifa-chips'), kept = [], picked = new Map(); for (const p of list(v.properties)) { const m = /^([^()]+?)(\s*\(.*\))?$/.exec(p), b = m && PROPERTIES.find(x => plain(x) === plain(m[1])); if (b) picked.set(b, p); else kept.push(p); }
    for (const p of PROPERTIES) { const b = button(pc, '', T(p), 'ifa-chip' + (picked.has(p) ? ' ifa-on' : ''), () => { if (picked.has(p)) picked.delete(p); else picked.set(p, p); b.toggleClass('ifa-on', picked.has(p)); b.setAttribute('aria-pressed', String(picked.has(p))); soil(); }); b.setAttribute('aria-pressed', String(picked.has(p))); }
    input(g4, 'others', T('Other properties, separated by commas'), T('Optional'), kept.join(', '), 'ifa-wide'); select(g4, 'mastery', T('Mastery'), ['', ...MASTERIES], '', x => (LANG === 'es' ? `${T(x)} (${x})` : x));
    const g5 = block(() => is('Armor', 'Vehicle')); input(g5, 'ac', T('AC'), T('14 + Dex (max 2)')); input(g5, 'strength', T('Strength needed'), '13'); check(g5, 'stealth_disadvantage', T('Disadvantage on Stealth'));
    const g6 = block(() => is('Weapon', 'Armor', 'Staff', 'Rod', 'Ammunition')), bf = el(g6, 'div', 'ifa-field'); el(bf, 'span', 'ifa-label', T('Magic bonus')); const bc = el(bf, 'div', 'ifa-chips'); let bonus = +v.bonus || 0; const bb = [0, 1, 2, 3].map(n => button(bc, '', n ? '+' + n : T('None'), 'ifa-chip', () => {
      bonus = n; if (n) { if (!ref.magic.checked) { ref.magic.checked = true; ref.rarity.value = RARITIES[n]; } } ref.name.value = ref.name.value.replace(/ \((variant|variante)\)$/, '').replace(/ \+\d$/, '') + (n ? ' +' + n : ''); if (ref.name2?.value) ref.name2.value = ref.name2.value.replace(/ \((variant|variante)\)$/, '').replace(/ \+\d$/, '') + (n ? ' +' + n : ''); soil(); look(); }));
    const g7 = block(() => true); input(g7, 'price', T('Price'), LANG === 'es' ? '15 po' : '15 GP', showPrice(v.price)); const w0 = readWeight(v.weight, 'en'); input(g7, 'weight', T('Weight'), LANG === 'es' ? '1,5 kg' : '3 lb', w0 ? showNumber(w0.n) + ' ' + w0.unit : v.weight || ''); input(g7, 'charges', T('Charges'), '7'); input(g7, 'recharge', T('Recharge'), T('1d6 + 1 at dawn')); input(g7, 'bundle', T('Units per purchase'), '20'); select(g7, 'slot', T('Worn on'), ['', ...SLOT_CHOICES], '', x => T(SLOTS[x] || 'Ring')); ref.slot.options[0].textContent = T('Automatic');

    const area = (p, label, value, rows) => { const a = el(box(p, label), 'textarea', '', undefined, { rows, placeholder: T('What it is, what it does and how it is used. Obsidian formatting works.') }); a.value = value || ''; a.addEventListener('input', soil); return a; };
    const text1 = area(form, T('Description'), text[main], '8');
    const more = el(form, 'details', 'ifa-more-lang'); el(more, 'summary', '', T('The same item in {0} (optional)', T(LANG_NAMES[second]))); if (names[second] || text[second]) more.open = true; input(more, 'name2', T('Name in {0}', T(LANG_NAMES[second])), '', names[second]); const text2 = area(more, T('Description in {0}', T(LANG_NAMES[second])), text[second], '6');
    const g8 = block(() => true); input(g8, 'aliases', T('Other names, separated by commas'), T('To find it by them too')); input(g8, 'source', T('Source'), T('Your campaign, a book…'));

    const ci = el(form, 'div', 'ifa-field'); el(ci, 'span', 'ifa-label', T('Picture (optional)')); const fi = el(ci, 'div', 'ifa-inline'), frame = el(fi, 'div'), path = el(fi, 'input', '', undefined, { type: 'text', placeholder: T('No picture: its initials are shown'), spellcheck: 'false', 'aria-label': T('Path of the picture') }), pickFile = el(fi, 'input', '', undefined, { type: 'file', accept: 'image/*', hidden: '' }); path.value = v.image || '';
    let fresh = null, url = null; const drop = () => { if (url) URL.revokeObjectURL(url); url = null; }; this.register(drop);
    const show = () => { frame.empty(); if (url) { const b = el(frame, 'div', 'ifa-badge'); el(b, 'img', '', undefined, { src: url, alt: '' }); } else this.badge(frame, { name: ref.name.value, language: LANG, image: path.value, type: ref.type.value, magic: ref.magic.checked, rarity: ref.rarity.value, path: '' }); };
    path.addEventListener('input', () => { fresh = null; drop(); soil(); show(); }); pickFile.addEventListener('change', () => { const f = pickFile.files?.[0]; if (!f) return; fresh = f; drop(); url = URL.createObjectURL(f); path.value = ''; path.placeholder = f.name; soil(); show(); });
    button(fi, 'image-plus', T('Choose'), '', () => pickFile.click()); button(fi, 'x', '', '', () => { fresh = null; drop(); path.value = ''; path.placeholder = T('No picture: its initials are shown'); soil(); show(); }, T('Remove picture'));

    const alert = el(form, 'div', 'ifa-alert', '', { hidden: '', role: 'status' }), foot = el(form, 'div', 'ifa-foot'), ok = el(foot, 'button', 'ifa-btn mod-cta', file ? T('Save changes') : T('Create item'), { type: 'submit' }); button(foot, '', T('Cancel'), '', () => this.cancel());
    const look = () => { blocks.forEach(([g, w]) => g.toggleClass('ifa-hidden', !w())); by.toggleClass('ifa-hidden', !ref.attunement.checked); bb.forEach((b, n) => { b.toggleClass('ifa-on', n === bonus); b.setAttribute('aria-pressed', String(n === bonus)); }); dl.empty(); (SUBTYPES[ref.type.value] || []).forEach(s => el(dl, 'option', '', undefined, { value: T(s) })); show(); };
    ref.name.addEventListener('input', show); look(); this.submit = () => form.requestSubmit();
    form.addEventListener('submit', async e => {
      e.preventDefault(); const fail = t => { alert.setText(t); alert.removeAttribute('hidden'); }, val = k => ref[k].value.trim(), num = s => (/^\d+$/.test(s) ? +s : s);
      if (!val('name')) { fail(T('Write a name for the item.')); ref.name.focus(); return; }
      ok.disabled = true;
      try {
        const t = val('type'), sub = Object.values(SUBTYPES).flat().find(s => plain(T(s)) === plain(val('subtype')) || plain(s) === plain(val('subtype'))) || val('subtype'), arm = armed(), shell = is('Armor', 'Vehicle'), lang = file ? v.language || main : main, n = { [main]: val('name'), [second]: val('name2') }, body = { [main]: text1.value, [second]: text2.value };
        // If the language it was written in is left without a name, the other one becomes the main one.
        const base = n[lang] ? lang : otherLang(lang), o = Object.assign({}, v, { name: n[base], language: base, name_en: '', name_es: '', ['name_' + otherLang(base)]: n[otherLang(base)], type: t, subtype: sub, magic: ref.magic.checked, consumable: ref.consumable.checked, rarity: val('rarity'), attunement: ref.attunement.checked, attunement_by: val('attunement_by'),
          damage: arm ? val('damage') : '', damage_type: arm ? val('damage_type') : '', versatile_damage: arm ? val('versatile_damage') : '', range: arm ? val('range') : '', properties: arm ? [...PROPERTIES.filter(p => picked.has(p)).map(p => picked.get(p)), ...list(val('others'))] : [], mastery: arm ? val('mastery') : '',
          ac: shell ? num(val('ac')) : '', strength: shell ? num(val('strength')) : '', stealth_disadvantage: shell && ref.stealth_disadvantage.checked, bonus: is('Weapon', 'Armor', 'Staff', 'Rod', 'Ammunition') && bonus ? bonus : '', price: storePrice(val('price')), weight: storeWeight(val('weight')), charges: num(val('charges')), recharge: val('recharge'), bundle: num(val('bundle')), slot: val('slot'), aliases: list(val('aliases')), source: val('source') });
        o.image = fresh ? await this.savePicture(fresh, o.name) : path.value.trim();
        const f = file ? await this.catalog.save(file, o, body) : await this.catalog.create(this.collection, o, body);
        this.dirty = false; this.mode = 'view'; this.sel = f.path; this.toast(file ? T('Item saved.') : T('{0}: item created.', val('name'))); this.catalog.cache = null; d.empty(); d.removeClass('ifa-editing');
        window.setTimeout(() => { if (!this._loaded) return; if (!this.who && this.current() && !this.filtered().some(x => x.path === this.sel)) this.clearFilters(); this.refresh(); this.listEl.querySelector('.ifa-sel')?.scrollIntoView({ block: 'nearest' }); }, 200);
      } catch (x) { console.error('Items for Atlas', x); fail(T('It could not be saved: {0}', x.message)); ok.disabled = false; }
    });
    if (!file) { ref.name.focus(); ref.name.select(); }
  }
  cancel() { this.mode = 'view'; this.dirty = this.dropping = false; this.drawDetail(); this.listEl.focus(); }
  async savePicture(file, name) {
    const ext = (/\.([a-z0-9]+)$/i.exec(file.name)?.[1] || 'png').toLowerCase(); if (!/^(png|jpe?g|webp|gif|avif|bmp|svg)$/.test(ext)) throw Error(T('Use a PNG, JPG, WebP, GIF, AVIF, BMP or SVG picture.'));
    const dir = await this.catalog.folder(`${COLLECTIONS}/${this.collection}/${FOLDER}/pictures`); const base = name.replace(/[\\/:*?"<>|#^[\]]/g, '-').trim() || 'item'; let p, i = 1; do { p = normalizePath(`${dir}/${base}${i > 1 ? ' ' + i : ''}.${ext}`); i++; } while (await this.app.vault.adapter.exists(p));
    await this.app.vault.createBinary(p, await file.arrayBuffer()); return p;
  }
  /** Keys while the tab is open. True if the key belongs to this panel. */
  key(e) {
    const mod = e.ctrlKey || e.metaKey, typing = !!e.target.closest?.('input,textarea,select,[contenteditable=true]');
    if (e.key === 'Escape') {
      if (e.isComposing) return true;
      if (this.mode === 'edit') { if (this.dirty && !this.dropping) { this.dropping = true; this.say(T('You have unsaved changes. Press Escape again to discard them.')); } else this.cancel(); e.preventDefault(); return true; }
      if (e.target === this.input && this.input.value) { this.setText(''); this.drawList(true); e.preventDefault(); return true; } return false;
    }
    if (mod && !e.shiftKey && !e.altKey) { const k = e.key.toLowerCase(); if (k === 'f') { this.input.focus(); this.input.select(); e.preventDefault(); return true; } if (k === 'n') { if (!this.who) this.edit(null); e.preventDefault(); return true; } if (k === 's' && this.mode === 'edit') { this.submit?.(); e.preventDefault(); return true; } if (/^[1-9]$/.test(k)) return false; }
    if (!typing || e.target === this.input) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!this.det.contains(e.target)) { this.move(e.key === 'ArrowDown' ? 1 : -1); e.preventDefault(); } return true; } if (e.key === 'Enter' && (e.target === this.input || e.target === this.listEl)) { this.move(0); e.preventDefault(); return true; } }
    return true;
  }
}

/* ------------------------------------------- tab in the asset manager */
/* Atlas offers no way to add a tab, so it is placed next to its own ones. If a new Atlas changes the asset manager, the panel opens in a window. */

class Tab {
  constructor(plugin) { this.plugin = plugin; this.docs = new Map(); this.mounts = new Map(); this.pending = 0; }
  watch(win) {
    const doc = win.document; if (this.docs.has(doc)) return; let frame = 0; const live = doc.getElementsByClassName('atlas-asset-manager-container');
    const look = () => { frame = 0; if (live.length || this.mounts.size) this.check(doc); };
    const obs = new win.MutationObserver(() => { if (!frame && (live.length || this.mounts.size)) frame = win.requestAnimationFrame(look); }); obs.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current'] });
    const key = e => this.key(e); win.addEventListener('keydown', key, true);
    this.docs.set(doc, () => { obs.disconnect(); if (frame) win.cancelAnimationFrame(frame); win.removeEventListener('keydown', key, true); }); look();
  }
  leave(win) { this.docs.get(win.document)?.(); this.docs.delete(win.document); for (const [c, m] of this.mounts) if (c.ownerDocument === win.document) this.unmount(c, m); }
  stop() { this.docs.forEach(f => f()); this.docs.clear(); this.mounts.forEach((m, c) => this.unmount(c, m)); }
  atlasTab(nav) { return nav.querySelector('button[aria-current="page"]'); }
  check(doc) {
    for (const [c, m] of this.mounts) if (!c.isConnected || !m.nav.isConnected) this.unmount(c, m);
    for (const c of doc.querySelectorAll('.atlas-asset-manager-container')) {
      const nav = c.querySelector('nav.atlas-asset-manager-tabs'), m = this.mounts.get(c); if (!nav) continue;
      if (!m) this.mount(c, nav);
      else {
        if (m.tab.parentElement !== nav) this.place(m);
        this.placeSmall(c, m);
        if (m.open && this.atlasTab(nav) !== m.was) this.show(c, false);
      }
    }
  }
  place(m) { m.nav.insertBefore(m.tab, m.nav.querySelector('.atlas-tab-divider') || null); }
  placeSmall(c, m) {
    const menu = c.querySelector('.atlas-am-tab-menu');
    const host = menu?.parentElement;
    if (m.host !== host) {
      m.host?.classList.remove('ifa-tab-host');
      m.host = host;
      host?.classList.add('ifa-tab-host');
    }
    if (!menu) m.small.remove();
    else if (menu.nextElementSibling !== m.small) menu.after(m.small);
  }
  mount(c, nav) {
    const doc = c.ownerDocument, m = { nav, open: false };
    const make = cls => {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'atlas-tab-button ifa-tab ' + cls;
      const s = doc.createElement('span');
      s.className = 'atlas-tab-label';
      s.textContent = this.plugin.manifest.name;
      b.append(s);
      b.addEventListener('click', e => { e.stopPropagation(); this.show(c, true); });
      return b;
    };
    m.tab = make(''); this.place(m);
    m.small = make('ifa-tab-small'); this.placeSmall(c, m);
    // Any other tab goes back to its own content, even the one that was already open.
    m.click = e => { if (m.open && e.target.closest?.('.atlas-asset-manager-tabs button, .atlas-am-tab-menu') && !e.target.closest('.ifa-tab')) this.show(c, false); }; c.addEventListener('click', m.click, true);
    this.mounts.set(c, m); if (this.pending && Date.now() < this.pending) { this.pending = 0; this.show(c, true); }
  }
  show(c, on) {
    const m = this.mounts.get(c); if (!m || m.open === on) return; m.open = on;
    for (const b of [m.tab, m.small]) if (b) { b.classList.toggle('atlas-active', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }
    if (on) {
      // Atlas forces the active background and shadow. Keep its page marker for navigation.
      m.was = this.atlasTab(m.nav);
      m.hadActive = m.was?.classList.contains('atlas-active');
      m.was?.classList.remove('atlas-active');
      c.dataset.ifaOpen = ''; m.side = c.createDiv({ cls: 'ifa-in-atlas' }); m.main = c.createDiv({ cls: 'ifa-in-atlas' });
      m.panel = new ItemsPanel(this.plugin, m.side, m.main, () => this.plugin.closeManager(), c.querySelector('.atlas-collection-selected')?.textContent.trim()); m.panel.load(); m.panel.listEl.focus({ preventScroll: true });
    } else {
      if (m.hadActive && this.atlasTab(m.nav) === m.was) m.was.classList.add('atlas-active');
      delete c.dataset.ifaOpen;
      m.panel?.unload(); m.panel = null; m.side?.remove(); m.main?.remove();
    }
  }
  unmount(c, m) {
    this.show(c, false);
    m.tab.remove(); m.small.remove(); m.host?.classList.remove('ifa-tab-host');
    c.removeEventListener('click', m.click, true);
    this.mounts.delete(c);
  }
  key(e) {
    for (const [c, m] of this.mounts) {
      if (!m.open || !c.isConnected || c.ownerDocument !== (e.target.ownerDocument || e.target)) continue;
      if (e.target.closest?.('.modal-container, .menu, .suggestion-container')) return; if (m.panel.key(e)) { e.stopPropagation(); return; }
      if ((e.ctrlKey || e.metaKey) && /^[1-9]$/.test(e.key)) this.show(c, false);
    }
  }
}

class ItemsWindow extends Modal {
  constructor(plugin) { super(plugin.app); this.plugin = plugin; }
  onOpen() {
    this.modalEl.addClass('ifa-window'); this.titleEl.setText(T('Items')); this.contentEl.addClass('ifa-frame');
    this.panel = new ItemsPanel(this.plugin, this.contentEl.createDiv(), this.contentEl.createDiv(), () => this.close()); this.panel.load();
    this.contentEl.addEventListener('keydown', e => { if (e.key !== 'Escape' && this.panel.key(e)) e.stopPropagation(); }, true);
  }
  /** Neither Escape nor a click outside throws away an item half written. */
  close() {
    const p = this.panel, e = this.modalEl.ownerDocument.defaultView?.event;
    if (p?._loaded && (e?.type === 'keydown' && e.key === 'Escape' ? p.key(e) : p.hold())) return;
    super.close();
  }
  onClose() { this.plugin.window = null; this.panel?.unload(); this.contentEl.empty(); }
}

/** The card inside an item note. It reads the note's properties, so it is always up to date and in the language on screen. */
class NoteCard extends MarkdownRenderChild {
  constructor(box, plugin, path) { super(box); Object.assign(this, { plugin, path }); }
  onload() { this.draw(); const f = () => this.draw(); this.plugin.catalog.listeners.add(f); this.register(() => this.plugin.catalog.listeners.delete(f)); }
  draw() { const b = this.containerEl, o = this.plugin.catalog.path(this.path); b.empty(); b.addClass('ifa-note-card'); if (!o) return; const h = el(b, 'div', 'ifa-card-head'); ItemsPanel.prototype.badge.call(this.plugin, h, o, 'ifa-big'); const t = el(h, 'div', 'ifa-card-title'); el(t, 'div', 'ifa-name', nameOf(o)); el(t, 'div', 'ifa-sub', [kindOf(o), o.magic && upper(T(o.rarity))].filter(Boolean).join(' · ')); const l = el(b, 'dl', 'ifa-data'); for (const [k, v] of facts(o)) { el(l, 'dt', '', k); el(l, 'dd', '', v); } button(h, 'pencil', T('Edit'), 'ifa-note-edit', e => { e.stopPropagation(); this.plugin.editItem(o.path); }); }
}

class Settings extends PluginSettingTab {
  getSettingDefinitions() {
    return [
      {
        name: T('Language'),
        desc: T('Changes the whole plugin, and the items already handed out in Atlas. Automatic follows Obsidian. Texts you write are not translated: each item can have its own version in the other language.'),
        aliases: ['Language', 'Idioma', 'English', 'Español'],
        control: { type: 'dropdown', key: 'language', options: { auto: T('Automatic'), en: 'English', es: 'Español' } }
      },
      {
        name: T('Weight'),
        desc: T('Unit shown everywhere. 1 lb counts as 0.5 kg, as in the game.'),
        aliases: ['Weight', 'Peso', 'lb', 'kg'],
        control: { type: 'dropdown', key: 'weight', options: { auto: T('Automatic'), lb: T('Pounds (lb)'), kg: T('Kilograms (kg)') } }
      },
      {
        name: T('Items for Atlas tab in the asset manager'),
        desc: T('Turned off, the panel opens in its own window.'),
        aliases: ['Items for Atlas', 'Tab', 'Pestaña'],
        control: { type: 'toggle', key: 'tab' }
      },
      {
        name: T('Use my items in Atlas'),
        desc: T('They appear in the search of Atlas’ inventory and in its random tables. It adds one table per collection and keeps it up to date. Needs the Bases core plugin.'),
        aliases: ['Bases', 'Random tables', 'Tablas aleatorias'],
        control: { type: 'toggle', key: 'search' }
      }
    ];
  }

  async setControlValue(key, value) {
    const p = this.plugin;
    p.settings[key] = value;
    if (key === 'language' || key === 'weight') {
      await p.changeLanguage();
      if (key === 'language') {
        if (typeof this.update === 'function') this.update();
        else this.display();
      }
      return;
    }
    await p.saveData(p.settings);
    if (key === 'tab') {
      p.tab.stop();
      if (value) p.watchWindows();
    }
    if (key === 'search' && value) p.books.soon(0);
  }

  // Obsidian before 1.13 calls display() directly.
  display() {
    this.containerEl.empty();
    for (const { name, desc, control } of this.getSettingDefinitions()) {
      const row = new Setting(this.containerEl).setName(name).setDesc(desc);
      const value = this.plugin.settings[control.key];
      const change = v => this.setControlValue(control.key, v);
      if (control.type === 'dropdown') row.addDropdown(d => d.addOptions(control.options).setValue(value).onChange(change));
      else row.addToggle(t => t.setValue(value).onChange(change));
    }
  }
}

module.exports = class ItemsForAtlas extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData()); this.memory = {}; this.setLanguage();
    this.catalog = new Catalog(this); this.catalog.start(); this.books = new Books(this); this.tab = new Tab(this); this.name();
    this.registerMarkdownCodeBlockProcessor(BLOCK, (src, box, ctx) => { ctx.addChild(new NoteCard(box, this, ctx.sourcePath)); });
    this.addSettingTab(new Settings(this.app, this));
    // The card already shows the properties of an item note, so they are only listed in source mode.
    const mark = () => this.app.workspace.iterateAllLeaves(l => { const v = l.view; if (v?.getViewType?.() === 'markdown') v.containerEl.toggleClass('ifa-item-note', !!(v.file && this.catalog.path(v.file.path))); });
    ['file-open', 'layout-change'].forEach(e => this.registerEvent(this.app.workspace.on(e, mark))); this.catalog.listeners.add(mark); this.register(() => this.app.workspace.iterateAllLeaves(l => l.view?.containerEl?.removeClass('ifa-item-note')));
    this.app.workspace.onLayoutReady(() => {
      mark();
      this.books.start(); if (this.settings.tab) this.watchWindows();
      this.registerEvent(this.app.workspace.on('window-open', (_, w) => { if (this.settings.tab) this.tab.watch(w); })); this.registerEvent(this.app.workspace.on('window-close', (_, w) => this.tab.leave(w)));
    });
  }
  onunload() { if (this.window) { this.window.panel?.unload(); this.window.close(); } this.tab?.stop(); this.books?.stop(); this.catalog?.stop(); }
  get atlas() { return this.app.plugins?.plugins?.['atlas-vtt']?.api; }
  setLanguage() {
    const s = this.settings; const l = getLanguage() || 'en';
    LANG = LANGS[s.language] ? s.language : /^es\b/i.test(l) ? 'es' : 'en'; UNIT = s.weight === 'lb' || s.weight === 'kg' ? s.weight : LANG === 'es' ? 'kg' : 'lb';
  }
  name() {
    if (!this.ribbon) this.ribbon = this.addRibbonIcon('package', this.manifest.name, () => this.open());
    this.addCommand({ id: 'open', name: T('Open items in the asset manager'), callback: () => this.open() }); this.addCommand({ id: 'open-window', name: T('Open items in a window'), callback: () => this.openWindow() });
  }
  async changeLanguage() { await this.saveData(this.settings); this.setLanguage(); this.name(); const open = [...this.tab.mounts].filter(([, m]) => m.open).map(([c]) => c); this.tab.stop(); if (this.settings.tab) { this.watchWindows(); open.forEach(c => this.tab.show(c, true)); } this.books.based.clear(); this.catalog.changed(); }
  watchWindows() { this.tab.watch(window); this.app.workspace.iterateAllLeaves(l => { const w = l.view?.containerEl?.ownerDocument?.defaultView; if (w) this.tab.watch(w); }); }
  closeManager() { try { this.atlas?.assetManager?.close?.(); } catch (e) { console.warn('Items for Atlas', e); } }
  /** One window at a time, and never behind the asset manager. */
  openWindow() { if (this.window) return; this.closeManager(); this.window = new ItemsWindow(this); this.window.open(); }
  /** Opens the panel with one item ready to edit. */
  editItem(path) { this.memory.sel = path; this.memory.edit = path; this.memory.who = null; this.memory.filters = null; const o = this.catalog.path(path); if (o) this.memory.collection = o.collection; this.open(); }
  open() {
    const own = () => this.openWindow(), am = this.atlas?.assetManager; if (!this.settings.tab) { own(); return; }
    const seen = [...this.tab.mounts.keys()].find(c => c.isConnected); if (seen) { this.tab.show(seen, true); return; } if (typeof am?.open !== 'function') { own(); return; }
    this.tab.pending = Date.now() + 3000; try { am.open(); } catch (e) { console.warn('Items for Atlas', e); this.tab.pending = 0; own(); return; }
    window.setTimeout(() => { if (this.tab.pending) { this.tab.pending = 0; own(); } }, 3000);
  }
};

/*
                    GNU AFFERO GENERAL PUBLIC LICENSE
                       Version 3, 19 November 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU Affero General Public License is a free, copyleft license for
software and other kinds of works, specifically designed to ensure
cooperation with the community in the case of network server software.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
our General Public Licenses are intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  Developers that use our General Public Licenses protect your rights
with two steps: (1) assert copyright on the software, and (2) offer
you this License which gives you legal permission to copy, distribute
and/or modify the software.

  A secondary benefit of defending all users' freedom is that
improvements made in alternate versions of the program, if they
receive widespread use, become available for other developers to
incorporate.  Many developers of free software are heartened and
encouraged by the resulting cooperation.  However, in the case of
software used on network servers, this result may fail to come about.
The GNU General Public License permits making a modified version and
letting the public access it on a server without ever releasing its
source code to the public.

  The GNU Affero General Public License is designed specifically to
ensure that, in such cases, the modified source code becomes available
to the community.  It requires the operator of a network server to
provide the source code of the modified version running there to the
users of that server.  Therefore, public use of a modified version, on
a publicly accessible server, gives the public access to the source
code of the modified version.

  An older license, called the Affero General Public License and
published by Affero, was designed to accomplish similar goals.  This is
a different license, not a version of the Affero GPL, but Affero has
released a new version of the Affero GPL which permits relicensing under
this license.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU Affero General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Remote Network Interaction; Use with the GNU General Public License.

  Notwithstanding any other provision of this License, if you modify the
Program, your modified version must prominently offer all users
interacting with it remotely through a computer network (if your version
supports such interaction) an opportunity to receive the Corresponding
Source of your version by providing access to the Corresponding Source
from a network server at no charge, through some standard or customary
means of facilitating copying of software.  This Corresponding Source
shall include the Corresponding Source for any work covered by version 3
of the GNU General Public License that is incorporated pursuant to the
following paragraph.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the work with which it is combined will remain governed by version
3 of the GNU General Public License.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU Affero General Public License from time to time.  Such new versions
will be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU Affero General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU Affero General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU Affero General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If your software can interact with users remotely through a computer
network, you should also make sure that it provides a way for users to
get its source.  For example, if your program is a web application, its
interface could display a "Source" link that leads users to an archive
of the code.  There are many ways you could offer source, and different
solutions will be better for different programs; see section 13 for the
specific requirements.

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU AGPL, see
<https://www.gnu.org/licenses/>.
*/

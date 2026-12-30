# Items for Atlas

Items for Atlas is a community extension. It is not made, endorsed or supported by Atlas VTT or Atlas Online. [Report a problem here](https://github.com/deenecan/items-for-atlas/issues).

[Español](#items-for-atlas-español)

Create items in Atlas VTT’s asset manager and give them to your players. Split a stack of arrows between two characters or put the loot in the party inventory. Players can see what they carry on their Atlas character sheets.

Your collection starts empty. The ten items below are from a demo campaign.

![The Items for Atlas tab with ten items, a search box, filters for rarity and attunement, and the New item button](images/items.png)

## Install

You need Obsidian on a computer and **Atlas VTT 0.25.0 or later** enabled in the same vault.

1. Open [Items for Atlas in the Obsidian directory](https://community.obsidian.md/plugins/items-for-atlas) and select **Add to Obsidian**.
2. Choose your vault, then install and enable **Items for Atlas**.

**Manual install:** Download [items-for-atlas-1.0.2.zip](https://github.com/deenecan/items-for-atlas/releases/download/1.0.2/items-for-atlas-1.0.2.zip) and extract it into `YourVault/.obsidian/plugins/`. The ZIP includes the `items-for-atlas` folder. Restart Obsidian and enable the plugin in **Settings → Community plugins**.

**Individual files:** Put `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/deenecan/items-for-atlas/releases/latest) in `YourVault/.obsidian/plugins/items-for-atlas/`. The folder icon next to **Installed plugins** opens the plugins folder.

## Use

### Create an item

Open the **Items for Atlas** tab in the Atlas asset manager and choose a collection. Click **New item**, enter a name and click **Create item**. Only the name is required.

Pick a type to see its fields. A weapon has damage and range, for example. You can also add a picture, price, weight and description.

**Edit** updates the copies you’ve already given out. To create a *Longsword +1* and keep the original longsword, select **Variant**.

### Give it to a character

1. Select the item, click **Give to…**, choose a character and quantity, then click **Give**.
2. Under **Inventories**, click the character's name. Choose a slot in the **Worn** column to equip the item, or **In the bag** to put it away.
3. Click **Open sheet** to see the equipment on the character's **Inventory** tab.

![Brenna’s inventory with her shield and cloak equipped, her coin balance and the weight of her gear](images/inventory.png)

**Giving several items to one character?** Open their inventory and click **Add items**. Click **+** beside each item, then **Done** to return. You can edit their coins at the top of the inventory.

### What the player sees

Brenna has her shield and cloak equipped. Her sword is still in her bag. Compare the **Worn** column above with her Atlas sheet below. You still calculate AC, attacks and damage.

![Brenna’s Atlas sheet showing the equipped shield and cloak above the full list of items](images/character-sheet.png)

### Split a stack of arrows

Quill has 20 arrows. Select them in his inventory, click **Pass to…** and choose another character in the same campaign. Enter **5** and click **Pass**. Quill keeps 15. Use **−** after each shot and **Remove** for the last arrow.

![Quill's equipped ring and a stack of 20 arrows with quantity controls](images/ammunition.png)

### Share supplies with the party

Who carries the rope? To share it, select **Party** under **Give to…**. On the Atlas campaign dashboard, choose **Party** under **Inventory**. The mount, lantern and rope appear in both views.

| Items for Atlas | Atlas campaign dashboard |
| --- | --- |
| ![The party inventory with a mount, a lantern and a rope](images/party.png) | ![The same three items in the party inventory on the campaign dashboard](images/campaign.png) |

## Settings and troubleshooting

- **Missing character?** Check that you have a campaign. In Atlas, right-click the token and choose **Make player character**. If the character appears under **Inventories** as **no player**, click the name to create a player for that campaign.
- **Missing Inventory tab?** Right-click the token and choose **Change statblock** to link it to the correct sheet.
- **Missing Items for Atlas tab?** Use the box icon in the left ribbon or the **Open items in a window** command. Atlas has no official API for this tab, so an Atlas update can affect it.

In **Settings → Items for Atlas**, choose a language and weight unit or turn off the tab to open the panel in its own window. The form shows one name and one description. If a translation is missing, it shows the original text. From Obsidian 1.13 onwards, search Settings for “Language” or “Idioma”.

Enable Obsidian’s **Bases** core plugin and **Use my items in Atlas** to find your items in Atlas' inventory search and random tables. The plugin keeps one table per collection up to date.

## Vault and compatibility

- Each item is a Markdown note in `atlas-vtt/collections/<collection>/items/`. Select an item and click **Open note** to read it in Obsidian.
- Atlas allows up to 200 units per inventory. A stack of 20 arrows counts as 20 units.
- Works offline. No data collection or account required.
- Tested on Windows with Atlas VTT 0.25.0. macOS, Linux and Atlas Online games are untested.

---

# Items for Atlas (español)

Items for Atlas es una extensión de la comunidad. Atlas VTT y Atlas Online no participan en su desarrollo, no la avalan ni ofrecen soporte para ella. [Informa de un problema aquí](https://github.com/deenecan/items-for-atlas/issues)

[English](#items-for-atlas)

Crea objetos en el gestor de recursos de Atlas VTT y repártelos entre tus jugadores. Cada jugador ve en su ficha lo que lleva encima. El equipo compartido se guarda en el inventario del grupo.

El catálogo empieza vacío. Los personajes y objetos de las capturas pertenecen a una campaña de demostración.

## Instalación

Necesitas Obsidian de escritorio con **Atlas VTT 0.25.0 o posterior** activado en la misma bóveda.

1. Abre [Items for Atlas en el directorio de Obsidian](https://community.obsidian.md/plugins/items-for-atlas) y pulsa **Add to Obsidian**.
2. Elige la bóveda de tu campaña, instala **Items for Atlas** y actívalo.

**Instalación manual:** descarga [items-for-atlas-1.0.2.zip](https://github.com/deenecan/items-for-atlas/releases/download/1.0.2/items-for-atlas-1.0.2.zip) y descomprímelo en `TuBóveda/.obsidian/plugins/`. El ZIP ya incluye la carpeta `items-for-atlas`. Reinicia Obsidian y activa el plugin en **Ajustes → Complementos de la comunidad**.

**Archivos sueltos:** coloca `main.js`, `manifest.json` y `styles.css` de la [última versión](https://github.com/deenecan/items-for-atlas/releases/latest) en `TuBóveda/.obsidian/plugins/items-for-atlas/`. El icono de carpeta junto a los complementos instalados abre la carpeta de plugins.

## Uso

### Crea tu primer objeto

Abre la pestaña **Items for Atlas** en el gestor de recursos de Atlas y elige una colección. Pulsa **Nuevo objeto**, escribe el nombre y pulsa **Crear objeto**. Solo el nombre es obligatorio.

Elige el tipo de objeto para ver sus campos. Para un arma, por ejemplo, puedes indicar el daño y el alcance. También puedes añadir una imagen, el precio, el peso y una descripción.

[Ver el catálogo de la campaña de ejemplo](images/items.png)

Usa **Editar** para actualizar también las copias que ya has repartido. Si quieres crear una *Espada larga +1* y conservar la espada original, selecciona **Variante**.

### Dale un objeto a un personaje

1. Selecciona el objeto, pulsa **Dar a…**, elige el personaje y la cantidad y confirma con **Dar**.
2. En **Inventarios**, pulsa el nombre del personaje. En la columna **Puesto**, elige dónde lleva el objeto o selecciona **En la mochila** para guardarlo.
3. Pulsa **Abrir hoja** y entra en la pestaña **Inventory** de la ficha.

En el [inventario de Brenna](images/inventory.png) puedes consultar el peso del equipo y ajustar las monedas que lleva encima.

**¿Quieres darle varios objetos a la vez?** Pulsa **Añadir objetos** en su inventario, usa el botón **+** de cada fila y pulsa **Terminar** para volver.

### Lo que ve el jugador

En [la ficha de Brenna](images/character-sheet.png) puedes comprobar que lleva el escudo en la mano secundaria y la capa puesta. La espada sigue en la mochila. El plugin muestra el equipo. La CA, los ataques y el daño se calculan aparte.

### Reparte las flechas de Quill

[Quill lleva 20 flechas](images/ammunition.png). Selecciónalas en su inventario, pulsa **Pasar a…** y elige otro personaje de la misma campaña. Escribe **5** y pulsa **Pasar**. A Quill le quedan 15. Usa **−** por cada disparo y **Eliminar** para quitar la última flecha.

### Guarda el botín del grupo

¿Quién lleva la cuerda? Si es de todos, pulsa **Dar a…** y elige **Grupo**. En el [inventario compartido](images/party.png) verás la montura, la linterna y la cuerda. Para ver esos mismos objetos desde el [panel de la campaña](images/campaign.png), abre **Inventory** y elige **Party**.

## Ajustes y dudas frecuentes

- **¿Falta un personaje?** Comprueba que tienes una campaña. En Atlas, haz clic derecho en el token y elige **Make player character**. Si aparece en **Inventarios** como «sin jugador», pulsa su nombre para crear el jugador en esa campaña.
- **¿Falta la pestaña Inventory en la ficha?** Haz clic derecho en el token y elige **Change statblock** para vincularlo a la ficha correcta.
- **¿Falta la pestaña Items for Atlas?** Pulsa el icono de la caja en la barra lateral izquierda o usa el comando **Abrir objetos en una ventana**. La integración con el gestor depende de la interfaz de Atlas y puede verse afectada por una actualización.

En **Ajustes → Items for Atlas** puedes cambiar el idioma y la unidad de peso o desactivar la pestaña para abrir el panel en su propia ventana. El formulario muestra un solo nombre y una sola descripción. Si falta una traducción, verás el texto original. Desde Obsidian 1.13 también puedes buscar «Idioma» o «Language» en Ajustes.

Activa el complemento básico **Bases** de Obsidian y la opción **Usar mis objetos en Atlas** para que los objetos aparezcan en el buscador del inventario de Atlas y en sus tablas aleatorias. El plugin mantiene al día una tabla por colección.

## Datos y compatibilidad

- Cada objeto es una nota Markdown en `atlas-vtt/collections/<colección>/items/`. Selecciona el objeto y pulsa **Abrir nota** para leerla en Obsidian.
- Atlas admite hasta 200 unidades por inventario. Un lote de 20 flechas cuenta como 20 unidades.
- Funciona sin conexión, no recoge datos y no requiere una cuenta.
- Probado en Windows con Atlas VTT 0.25.0. Quedan por probar macOS, Linux y las partidas con Atlas Online.

---

## License

Copyright © 2026 Deen Ecan. From **1.0.2**, the plugin code is licensed under the [GNU Affero General Public License v3.0 only](LICENSE) (`AGPL-3.0-only`). [NOTICE](NOTICE) contains the section 7 attribution and origin terms and the additional permission to distribute the plugin with Obsidian.

If you distribute a modified version, credit the original author, mark your changes and provide the corresponding source under the AGPL. If users interact with your modified version over a network, offer them its corresponding source as described in section 13. The license permits commercial use. These terms apply to the plugin, not to your campaign notes or the items you write.

Desde la **1.0.2**, el código se publica bajo la [GNU AGPL v3.0 únicamente](LICENSE). Si distribuyes una versión modificada, conserva la atribución, identifica los cambios y facilita el código fuente correspondiente bajo la AGPL. Si los usuarios interactúan por red con tu versión modificada, ofréceles el código fuente según la sección 13. La licencia permite el uso comercial. Tus notas y objetos siguen siendo tuyos.

Unofficial, and not affiliated with Atlas VTT or Wizards of the Coast.

The item pictures in the screenshots are public-domain drawings by Pearson Scott Foresman, from Wikimedia Commons.

This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode. Only game terms are used (item types, rarities, weapon properties and masteries).

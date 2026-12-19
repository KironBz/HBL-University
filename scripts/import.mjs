import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {validate} from './catalog.mjs'
const html = await readFile(process.argv[2] || 'private/Indice_Mecatronica_2016.html','utf8')
const data = html.match(/<script\b[^>]*\bid=["']catalog["'][^>]*>([\s\S]*?)<\/script>/i)
if (!data) throw Error('Falta el bloque catalog')
const catalog = JSON.parse(data[1])
console.log('Claves, temas, subtemas y apartados:',validate(catalog))
await mkdir('private',{recursive:true})
await writeFile('private/catalog.json',JSON.stringify(catalog,null,2),{flag:'wx'})

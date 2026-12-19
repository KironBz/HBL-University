import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validate} from './catalog.mjs'
test('rechaza otros planes',()=>assert.throws(()=>validate({}),/Solo se admite/))
const node = {id:'FI-MEC-2016-1540',clave:'1540',temas:[]}
test('rechaza duplicados',()=>assert.throws(()=>validate({id_plan:'FI-MEC-2016',asignaturas:[node,node]}),/duplicado/))
test('frena si el catálogo está incompleto',()=>assert.throws(()=>validate({id_plan:'FI-MEC-2016',asignaturas:[node]}),/Revisar cambios/))

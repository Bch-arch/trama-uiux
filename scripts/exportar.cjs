
'use strict';
// Crea una copia nueva y verificada. No incluye historial, cuentas ni configuración del proveedor.
const fs=require('node:fs');
const path=require('node:path');
const run=require('node:child_process').execFileSync;
const dest=process.argv[2];
if(!dest)throw Error('Indica un directorio nuevo, por ejemplo ../trama-uiux');
const target=path.resolve(dest);
const rel=path.relative(process.cwd(),target);
if(rel===''||(!rel.startsWith('..'+path.sep)&&!path.isAbsolute(rel)))throw Error('El destino debe quedar fuera del proyecto');
run(process.execPath,['build.cjs'],{stdio:'inherit'});
const files=require('./verificar.cjs')();
fs.mkdirSync(target);
for(const f of files){
  const out=path.join(target,f);
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.copyFileSync(f,out,fs.constants.COPYFILE_EXCL);
}
run(process.execPath,['scripts/verificar.cjs','--copia'],{cwd:target,stdio:'inherit'});
console.log('Copia lista en '+target);

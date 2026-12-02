// Kullanım: RK_KEY=<anahtar> node tools/sifrele.mjs state.json > data.json
// state.json: {roster,kilo,boy,set,moves,ts}. Anahtar bu depoda tutulmaz.
import {readFileSync} from 'node:fs';
import {createCipheriv,randomBytes} from 'node:crypto';
const key=Buffer.from(process.env.RK_KEY||'','base64url');
if(key.length!==32){console.error('RK_KEY 32 bayt olmalı');process.exit(1)}
const st=JSON.parse(readFileSync(process.argv[2],'utf8'));
if(st.set)delete st.set.syncKey;
const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv);
const ct=Buffer.concat([c.update(JSON.stringify(st),'utf8'),c.final(),c.getAuthTag()]);
process.stdout.write(JSON.stringify({v:1,iv:iv.toString('base64url'),ct:ct.toString('base64url')}));

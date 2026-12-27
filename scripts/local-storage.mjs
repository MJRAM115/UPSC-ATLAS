import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
export function localStorage() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../drizzle/0000_study_state.sql',import.meta.url),'utf8'));
  const DB = {prepare(sql) {
    const statement = db.prepare(sql);
    return {bind(...args) {
      return {first:async()=>statement.get(...args),run:async()=>({meta:statement.run(...args)})};
    }};
  }};
  const files=new Map();
  const BUCKET={
    async put(key,body,options){const row={key,body,uploaded:new Date(),size:body.byteLength,customMetadata:options.customMetadata};files.set(key,row);return row;},
    async get(key){return files.get(key);},
    async delete(key){files.delete(key);},
    async list({prefix}){return {objects:[...files.values()].filter(x=>x.key.startsWith(prefix)),truncated:false};}
  };
  return {DB,BUCKET};
}

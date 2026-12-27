import {invoice} from './invoice.mjs';
import {expenseReport} from './expenses.mjs';
import {auditContacts} from './csv.mjs';
import {planCapacity} from './capacity.mjs';
const handlers=new Map([['invoice',invoice],['expenses',expenseReport],['csv',auditContacts],['capacity',planCapacity]]);
export function hasLab(kind){return handlers.has(kind);}
export function runLab(kind,input){if(!hasLab(kind))throw new RangeError('Unknown lab.');if(!input||typeof input!=='object'||Array.isArray(input))throw new RangeError('Expected an object.');return handlers.get(kind)(input);}

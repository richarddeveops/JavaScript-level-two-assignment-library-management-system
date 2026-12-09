export function isValidCopyCount(value){return Number.isInteger(value)&&value>0&&value<=10000}
export function isValidDueDate(value,today=new Date().toISOString().slice(0,10)){return typeof value==="string"&&/^\\d{4}-\\d{2}-\\d{2}$/.test(value)&&value>=today&&Number.isFinite(Date.parse(value+"T00:00:00"))}
export function normaliseEmail(value){return String(value??"").trim().toLowerCase()}
export function hasDuplicateEmail(members,email,exceptId=""){const normal=normaliseEmail(email);return members.some(member=>member.id!==exceptId&&normaliseEmail(member.email)===normal)}
export function availableCopies(quantity,activeLoans){return Math.max(0,quantity-activeLoans)}

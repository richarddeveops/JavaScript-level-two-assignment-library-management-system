import test from "node:test";
import assert from "node:assert/strict";
import {isValidCopyCount,isValidDueDate,normaliseEmail,hasDuplicateEmail,availableCopies} from "../src/domain.js";
test("copy count must be a positive integer within the supported limit",()=>{assert.equal(isValidCopyCount(1),true);assert.equal(isValidCopyCount(4),true);assert.equal(isValidCopyCount(0),false);assert.equal(isValidCopyCount(-2),false);assert.equal(isValidCopyCount(1.5),false);assert.equal(isValidCopyCount(10001),false)});
test("due date must be today or later and use a real calendar date",()=>{assert.equal(isValidDueDate("2026-12-09","2026-12-09"),true);assert.equal(isValidDueDate("2026-12-10","2026-12-09"),true);assert.equal(isValidDueDate("2026-12-08","2026-12-09"),false);assert.equal(isValidDueDate("2026-02-30","2026-02-01"),false);assert.equal(isValidDueDate("not-a-date","2026-02-01"),false)});
test("email normalisation trims whitespace and ignores case",()=>assert.equal(normaliseEmail("  Reader@Example.COM "), "reader@example.com"));
test("duplicate email check excludes the record being edited",()=>{const members=[{id:"1",email:"a@example.com"}];assert.equal(hasDuplicateEmail(members,"A@example.com"),true);assert.equal(hasDuplicateEmail(members,"A@example.com","1"),false)});
test("available copies cannot fall below zero",()=>{assert.equal(availableCopies(8,3),5);assert.equal(availableCopies(2,4),0)});

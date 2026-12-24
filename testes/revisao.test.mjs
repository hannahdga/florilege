import assert from "node:assert/strict";
import * as R from "../js/revisao.js";
import ru from "../conteudo/ru.js";
const h = "2026-12-31";
assert.equal(R.somar(h, 1), "2027-01-01");
let c, d = h; const datas = [];
for (let i = 0; i < 6; i++) { c = R.responder(c, true, d); datas.push(R.distancia(d, c.volta)); d = c.volta; }
assert.deepEqual(datas, [1, 3, 7, 14, 30, 30]);
c = R.responder(undefined, true, h); assert.deepEqual(R.responder(c, true, h), c, "treino extra não adianta");
c = R.responder({ nivel: 4, volta: "2027-01-20" }, false, h); assert.deepEqual(c, { nivel: 0, volta: h });
assert.deepEqual(R.vencidas({ а: { volta: h }, б: { volta: "2027-01-01" } }, h), ["а"]);
assert.equal(R.sequencia(["2026-12-31", "2026-12-28", "2026-12-27", "2026-12-20"], h), 3);
assert.equal(R.sequencia(["2026-12-27"], h), 0);
assert.equal(ru.letras.map((l) => l.letra).join(""), "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ");
assert.equal([...ru.grupos.map((g) => g.letras).join("")].sort().join(""), ru.letras.map((l) => l.id).sort().join(""));
assert.equal(new Set(ru.letras.map((l) => l.soa)).size, 33);
for (const l of ru.letras) { assert.ok(l.palavra.includes(l.id), l.letra); if (l.parece) assert.notEqual(l.parece[1], l.soa); }
assert.equal(ru.letras.filter((l) => l.parece).map((l) => l.letra).join(""), "ВНРСУХ");
console.log("regras e conteúdo: ok");

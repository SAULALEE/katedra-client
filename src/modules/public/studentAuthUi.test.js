import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const exists = (path) => existsSync(fileURLToPath(new URL(path, import.meta.url)));

test('las pantallas de acceso de alumnos reutilizan el shell de profesores con acento violeta', async () => {
  const pages = await read('./pages/StudentPages.jsx');

  assert.match(pages, /import TeacherAuthShell[\s\S]*from '..\/..\/..\/app\/components\/auth\/TeacherAuthShell/);
  assert.equal((pages.match(/accent: 'violet'|accent="violet"/g) || []).length > 0, true);
  assert.match(pages, /StudentCharacter/);
  assert.match(pages, /className="kt-input"/);
  assert.match(pages, /<SubmitButton/);
  assert.doesNotMatch(pages, /StudentAuthFrame/);
  assert.equal(exists('./components/StudentAuthFrame.jsx'), false);
});

test('las rutas de acceso de alumnos se muestran a pantalla completa, fuera del layout público', async () => {
  const app = await read('../../App.jsx');
  const layoutStart = app.indexOf('<Route path="/alumnos" element={<StudentLayout />}>');
  const layoutEnd = app.indexOf('</Route>', layoutStart);
  const layout = app.slice(layoutStart, layoutEnd);

  for (const path of ['iniciar-sesion', 'crear-cuenta', 'recuperar-contrasena', 'restablecer-contrasena']) {
    assert.match(app, new RegExp(`path="/alumnos/${path}"`));
    assert.doesNotMatch(layout, new RegExp(`path="${path}"`));
  }
});

test('el shell de acceso expone tokens de color y un acento violeta sin cambiar el de profesores', async () => {
  const shell = await read('../../app/components/auth/TeacherAuthShell.jsx');
  const css = await read('../../app/components/auth/teacherAuth.css');
  const login = await read('../../app/pages/Login.jsx');

  assert.match(shell, /data-accent=\{accent\}/);
  assert.match(css, /\.kt-page\[data-accent="violet"\]/);
  assert.match(css, /--kt-accent:\s*#7C3AED/i);
  assert.match(css, /background: linear-gradient\(150deg, var\(--kt-accent\), var\(--kt-accent-strong\)\)/);
  assert.doesNotMatch(login, /accent=/);
});

test('la alumna ilustrada comparte las animaciones del profesor y lleva mochila y libro', async () => {
  const character = await read('./components/StudentCharacter.jsx');

  assert.match(character, /export default function StudentCharacter/);
  assert.match(character, /export function StudentMiniCharacter/);
  for (const cls of ['kt-char', 'kt-eyes', 'kt-arm', 'kt-float']) assert.match(character, new RegExp(cls));
  assert.match(character, /backpack/i);
  assert.match(character, /book/i);
});

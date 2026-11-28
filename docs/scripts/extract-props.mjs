import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../..', import.meta.url));
const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
const outDir = path.join(root, 'docs/generated');

function cleanComment(node) {
  const parts = (node.jsDoc ?? []).flatMap((doc) => {
    if (typeof doc.comment === 'string') return [doc.comment];
    if (Array.isArray(doc.comment)) return doc.comment.map((part) => part.text);
    return [];
  });
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

function findProps(source) {
  let declaration;
  const visit = (node) => {
    if (declaration) return;
    if ((ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) && node.name.text === 'Props') {
      declaration = node;
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return declaration;
}

function membersOf(declaration, source) {
  if (!declaration) return [];
  const type = ts.isInterfaceDeclaration(declaration) ? declaration : declaration.type;
  if (!type || !(ts.isTypeLiteralNode(type) || ts.isInterfaceDeclaration(declaration))) return [];
  const members = ts.isInterfaceDeclaration(declaration) ? declaration.members : type.members;
  return members.filter(ts.isPropertySignature).map((member) => ({
    name: member.name.getText(source),
    type: member.type?.getText(source).replace(/\s+/g, ' ').trim() ?? 'unknown',
    required: !member.questionToken,
    description: cleanComment(member),
  }));
}

function defaultsOf(source) {
  const found = new Map();
  const visit = (node) => {
    if (ts.isFunctionDeclaration(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) {
      const parameter = node.parameters[0];
      if (parameter && ts.isObjectBindingPattern(parameter.name)) {
        for (const element of parameter.name.elements) {
          const name = (element.propertyName ?? element.name).getText(source);
          if (element.initializer) found.set(name, element.initializer.getText(source).replace(/\s+/g, ' '));
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const result = {};
for (const item of registry.items) {
  const sources = item.files.filter((file) => file.endsWith('.tsx') || file.endsWith('.ts'));
  let props = [];
  let defaults = new Map();
  for (const file of sources) {
    const text = await readFile(path.join(root, file), 'utf8');
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const declaration = findProps(source);
    if (declaration) {
      props = membersOf(declaration, source);
      defaults = defaultsOf(source);
      break;
    }
  }
  result[item.name] = props.map((prop) => ({ ...prop, default: defaults.get(prop.name) ?? '' }));
}

await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'props.json'), `${JSON.stringify(result, null, 2)}\n`);
console.log(`Extracted props for ${Object.keys(result).length} components`);

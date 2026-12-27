export function requiredElement<T extends Element>(
  selector: string,
  type: abstract new (...args: never[]) => T,
  root: ParentNode = document,
): T {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) throw new Error(`Required element missing: ${selector}`);
  return element;
}

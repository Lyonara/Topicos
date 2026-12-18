export class NumericBSTNode {
  left: NumericBSTNode | null = null;
  right: NumericBSTNode | null = null;

  constructor(public readonly value: number) {}
}
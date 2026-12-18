import { NumericBSTNode } from "./NumericBSTNode";

export class NumericBST {
  private root: NumericBSTNode | null = null;

  insert(value: number): boolean {
    if (this.root === null) {
      this.root = new NumericBSTNode(value);
      return true;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) {
        return false;
      }

      if (value < current.value) {
        if (current.left === null) {
          current.left = new NumericBSTNode(value);
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new NumericBSTNode(value);
          return true;
        }
        current = current.right;
      }
    }
  }

  contains(value: number): boolean {
    let current = this.root;
    while (current !== null) {
      if (value === current.value) {
        return true;
      }
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  inOrder(): number[] {
    const values: number[] = [];

    const visit = (node: NumericBSTNode | null): void => {
      if (node === null) {
        return;
      }
      visit(node.left);
      values.push(node.value);
      visit(node.right);
    };

    visit(this.root);
    return values;
  }

  height(): number {
    const nodeHeight = (node: NumericBSTNode | null): number => {
      if (node === null) {
        return -1;
      }
      return 1 + Math.max(nodeHeight(node.left), nodeHeight(node.right));
    };

    return nodeHeight(this.root);
  }
}
export class Node {
  constructor() {
    this._value = null;
    this._nextNode = null;
  }

  get value() {
    return this._value;
  }
  set value(x) {
    this._value = x;
  }

  get nextNode() {
    return this._nextNode;
  }

  set nextNode(x) {
    this._nextNode = x;
  }
}

export const linkedList = (() => {
  let head = null;
  let _size = 0;

  const append = (value) => {
    if (!head) {
      const node = new Node();
      node.value = value;
      head = node;
      _size++;
    }
  };

  const size = () => {
    return _size;
  };

  const toString = () => {
    if (!head) {
      console.log("empty");
    }
    let curr = head;
    for (let i = 0; i < size(); i++) {
      console.log(curr.value);
      curr = curr.nextNode;
    }
  };

  return { append, size, toString };
})();
linkedList.append("bruh");
linkedList.toString();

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
      return;
    }
    let curr = head;
    while (curr.nextNode) {
      curr = curr.nextNode;
    }
    const newNode = new Node();
    newNode.value = value;
    _size++;

    curr.nextNode = newNode;
  };

  const prepend = (value) => {
    if (!head) {
      head = new Node();
      head.value = value;
      _size++;
      return;
    }

    const node = new Node();
    node.value = value;
    node.nextNode = head;
    head = node;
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
      console.log(`( ${curr.value} ) -> `);
      curr = curr.nextNode;
    }
  };

  return { append, size, toString };
})();
linkedList.append("bruh");
linkedList.append("spiderman");
console.log(linkedList.size());
linkedList.toString();

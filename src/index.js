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
  let _head = null;
  let _size = 0;

  const append = (value) => {
    if (!_head) {
      const node = new Node();
      node.value = value;
      _head = node;
      _size++;
      return;
    }
    let curr = _head;
    while (curr.nextNode) {
      curr = curr.nextNode;
    }
    const newNode = new Node();
    newNode.value = value;
    _size++;

    curr.nextNode = newNode;
  };

  const prepend = (value) => {
    if (!_head) {
      _head = new Node();
      _head.value = value;
      _size++;
      return;
    }

    const node = new Node();
    node.value = value;
    node.nextNode = _head;
    _head = node;
    _size++;
  };

  const size = () => {
    return _size;
  };

  const head = () => {
    return _head;
  };

  const tail = () => {
    let curr = head();
    while (curr.nextNode) {
      curr = curr.nextNode;
    }
    return curr.value;
  };

  const toString = () => {
    if (!_head) {
      console.log("empty");
    }
    let curr = _head;
    for (let i = 0; i < size(); i++) {
      console.log(`( ${curr.value} ) -> `);
      curr = curr.nextNode;
    }
  };

  const at = (index) => {
    let curr = head();
    for (let i = 0; i < index; i++) {
      if (curr.nextNode) {
        curr = curr.nextNode;
      } else {
        return undefined;
      }
    }
    return curr.value;
  };

  const pop = () => {
    if (!head()) {
      return undefined;
    }

    let removedHead = head();
    _head = _head.nextNode;
    return removedHead.value;
  };

  const contains = (value) => {
    let curr = head();
    while (curr.value != value) {
      if (!curr.nextNode) {
        return false;
      }
      curr = curr.nextNode;
    }
    return true;
  };

  const findIndex = (value) => {
    let index = 0;
    let curr = head();
    while (curr.value != value) {
      if (!curr.nextNode) {
        return -1;
      }
      curr = curr.nextNode;
      index++;
    }
    return index;
  };

  return {
    append,
    size,
    toString,
    prepend,
    head,
    tail,
    at,
    pop,
    contains,
    findIndex,
  };
})();
linkedList.append("bruh");
linkedList.append("spiderman");
linkedList.prepend("first");
// console.log(linkedList.size());
linkedList.toString();
console.log(linkedList.tail());
console.log(linkedList.at(2));
console.log(linkedList.pop());
console.log(linkedList.contains("roland")); // returns false
console.log(linkedList.contains("spiderman")); // returns true
console.log(linkedList.findIndex("bruh")); // returns index of bruh
console.log(linkedList.contains("banana")); // returns -1 (because banana doesnt exist in the list)

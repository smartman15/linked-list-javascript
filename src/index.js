class Node {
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

const linkedList = (() => {
  let head = null;
  let _size = 0;

  const append = (value) => {
    if (!head) {
      const node = new Node();
      node.value = value;
      head = node;
      size++;
    }
  };

  const size = () => {
    return _size;
  };
})();

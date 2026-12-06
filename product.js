class Product {
  #price;
  #quantity;
  constructor(name, price, quantity, id) {
    this.name = name;
    this.#price = price;
    this.#quantity = quantity;
    this.id = id;
  }
  showProduct() {
    console.log(
      `Product name: ${this.name}, Price: ${this.#price}, Quantity: ${this.#quantity}, ID: ${this.id}`,
    );
  }
  buyprdoduct;
}

# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. Composition because a house can have many rooms
2. Inheritance because a bicycle is a type of vehicle
3. Composition because a school can have many teachers
4. Inheritance because a penguin is a type of bird
5. Composition because an order can have multiple order items.
6. Inheritance because a checking account is a type of bank account

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making the properties private prevents the property from being access from outside preventing unwanted and unexpected mutation and also follows encapsulation.

b) You want both arrays to be private so that no one can have access and manipulate the data such as adding books that don't exist are added or in the checked out deleted a book.This also follows the encapsulation practice in which only the classes you need to use such array can have limited access with getters and setters from the library class, that will usually have checks before they can access or change elements from the array or the array its self.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) Both the `balance` and `transaction` should be private because those are variables that you don't want just anyone to have access or changing. For example the user can erase their transaction history or change their own balance or maybe a bankteller can cause and error and change such elements.

b) Your rewritten class...

```js
class BankAccount {
  #balance;
  #transactions;
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }
  get balance() {
    return this.#balance;
  }
  setBalance(amount) {
    this.balance = amount;
  }
  get transactions() {
    return this.#transactions;
  }

  deposit(amount) {
    this.setBalance(this.balance + amount);
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount > this.balance) {
      return;
    }
    this.balance(this.balance - amount);
    this.transactions.push({ type: "withdrawal", amount });
  }
}
```

c) In the `withdraw` method I have added a if statement that will just not modify anything and continue with the program this is because if they withdraw more then the user has they will end up with a negative number which should not happen.

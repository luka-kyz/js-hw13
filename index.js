// // 1
// const user = {
//   name: "John",
//   age: 20,
//   hobby: "tennis",
//   premium: true,
// };

// user.mood = "happy";
// user.hobby = "skydiving";
// user.premium = false;

// for (const [key, value] of Object.entries(user)) {
//   console.log(`${key}: ${value}`);
// }

// // 2
// function countProps(obj) {
//   let count = 0;

//   for (const {} of Object.entries(obj)) {
//     count++;
//   }

//   return count;
// }

// console.log(countProps({ name: "John", age: 20 }));

// // 3
// function findBestEmployee(employees) {
//   let bestName = "";
//   let maxTasks = 0;

//   for (const [name, tasks] of Object.entries(employees)) {
//     if (tasks > maxTasks) {
//       maxTasks = tasks;
//       bestName = name;
//     }
//   }

//   return bestName;
// }

// console.log(
//   findBestEmployee({
//     John: 10,
//     Ann: 25,
//     Mike: 15,
//   })
// );

// // 4
// function countTotalSalary(employees) {
//   let total = 0;

//   for (const [, salary] of Object.entries(employees)) {
//     total += salary;
//   }

//   return total;
// }

// console.log(
//   countTotalSalary({
//     Luka: 1000,
//     SecondLuka: 1500,
//     ThirdLuka: 2000,
//   })
// );

// // 5
// function getAllPropValues(arr, prop) {
//   const result = [];

//   for (const obj of arr) {
//     const { [prop]: value } = obj;
//     if (value !== undefined) {
//       result.push(value);
//     }
//   }

//   return result;
// }

// const games = [
//   { name: "spider man 1", price: 100 },
//   { name: "spider man 2", price: 50 },
// ];

// console.log(getAllPropValues(games, "name"));

// // 6
// function calculateTotalPrice(allProducts, productName) {
//   let total = 0;

//   for (const { name, price, quantity } of allProducts) {
//     if (name === productName) {
//       total += price * quantity;
//     }
//   }

//   return total;
// }

// const productsList = [
//   { name: "apple", price: 100, quantity: 2 },
//   { name: "banana", price: 50, quantity: 3 },
//   { name: "potato", price: 100, quantity: 1 },
// ];

// console.log(calculateTotalPrice(productsList, "apple"));

const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const account = {
  balance: 0,
  transactions: [],

  createTransaction(amount, type) {
    return {
      id: Date.now(),
      amount,
      type,
    };
  },

  deposit(amount) {
    this.balance += amount;

    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);

    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Недостатньо коштів!");
      return;
    }

    this.balance -= amount;

    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);

    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    for (const transaction of this.transactions) {
      const { id: transactionId } = transaction;

      if (transactionId === id) {
        return transaction;
      }
    }
  },

  getTransactionTotal(type) {
    let total = 0;

    for (const { type: t, amount } of this.transactions) {
      if (t === type) {
        total += amount;
      }
    }

    return total;
  },
};

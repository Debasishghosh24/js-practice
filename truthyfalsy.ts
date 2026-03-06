interface User {
  address?: {
    city: string
  }
}

const user: User = {
//   address: {
//     city: "null"
//   }

address: {
    city: " ",
}
}

if (user && user.address && user.address.city) {
  console.log(user);
}
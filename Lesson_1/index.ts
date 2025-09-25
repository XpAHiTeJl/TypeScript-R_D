interface User {
  name: string;
  birthdate: string | Date;
  mobileNumber: string | number;
  address: undefined | string;
}

const user: User = {
  name: "John",
  birthdate: new Date("1990-01-01"),
  mobileNumber: "0987",
  address: undefined,
};
const user1: User = {
  name: "Mike",
  birthdate: new Date("05-06-2005"),
  mobileNumber: "123",
  address: "Пушкина, дом Калатушкина",
};

function UserInfo(user: User) {
  console.log("====================");
  console.log(`Имя: ${user.name}`);
  console.log(
    `Дата рождения: ${
      user.birthdate instanceof Date
        ? user.birthdate.toLocaleDateString()
        : user.birthdate
    }`
  );
  console.log(`Телефон: ${user.mobileNumber}`);
  console.log(`Адрес: ${user.address ?? "нет данных"}`);
  console.log("====================");
}

UserInfo(user);
UserInfo(user1);

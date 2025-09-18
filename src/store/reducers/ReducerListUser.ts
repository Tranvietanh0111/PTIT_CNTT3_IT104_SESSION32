const initialState = {
  users2: [
    {
      id: 1,
      name: "Vũ Văn Đoàn",
      gender: "Nam",
      born: "20/03/2023",
      address: "Hà Đông, Hà Nội"
    },
    {
      id: 2,
      name: "Phương Anh",
      gender: "Nữ",
      born: "20/03/2023",
      address: "Hà Đông, Hà Nội"
    }
  ],
};
export const reducerListUser = (state = initialState, action: any) => {
  switch (action.type) {
    case "ADD":
      return {...state};
    case "EDIT":
      return {...state};
    case "DELETE":
      return {...state};
    default:
      return {...state};
  }
};
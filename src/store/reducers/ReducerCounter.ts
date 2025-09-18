// reducer bản chất là những cái hàm, mục đich của hàm để tính toán trả về state mới dựa vào acction
const initialState = {
  count: 0,
  status: true,
};

export const reducerCounter: any = (state = initialState, action: any) => {
  switch (action.type) {
    case "INCERMENT":
      console.log("Tăng count");
      state.count = state.count + 1;
      return { ...state};
    case "GIAM":
      console.log("Giảm count");
      state.count = state.count - 1;
      return { ...state };
    default:
      return state;
  }
};

const initialState = {
  user: {
    email: "",
    password: ""
  },
  isRegistered: false
}

export const reducerResgin = (state = initialState, action: any) => {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        user: {
          email: action.payload.email,
          password: action.payload.password
        },
        isRegistered: true
      }
    default:
      return state
  }
}
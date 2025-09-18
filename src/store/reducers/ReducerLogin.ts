const initialState = {
  currentUser: null
}

export const reducerLogin = (state = initialState, action: any) => {
  switch (action.type) {
    case "SUCCESSS":
      return { ...state, currentUser: action.payload }
    case "OUT":
      return { ...state, currentUser: null }
    default:
      return state
  }
}
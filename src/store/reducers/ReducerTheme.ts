const initialState = {
  darkMode: false
}

export const reducerTheme = (state = initialState, action: any) => {
  switch (action.type) {
    case "CLICKTHEME":
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
};
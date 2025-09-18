type State = {
  numbers: number[]
}

const initialState: State = {
  numbers: []
}

export const reducerRandom = (state = initialState, action: any): State => {
  switch (action.type) {
    case "RANDOM":
      const randomNumber = Math.floor(Math.random() * 100)
      return {
        ...state,
        numbers: [...state.numbers, randomNumber]
      }
    default:
      return state
  }
}

const initialState = {
    company: "Rikkei Academy"
}

export const reducerCompany = (state = initialState, action: any) => {
    switch(action.type) {
        case "CLICK":
            return { ...state, company: "RikkeiSoft" }
        default:
            return state
    }
}
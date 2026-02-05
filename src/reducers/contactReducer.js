export const initialState = {
  name: '',
  email: '',
  submitted: false,
};

export function contactReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SUBMIT':
      return { ...state, submitted: true };
    default:
      return state;
  }
}

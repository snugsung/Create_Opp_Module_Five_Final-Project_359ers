export function cartReducer(state, action) {
    switch (action.type) {
      case 'delete': {
        return {
          ...state,
          products: state.products.filter((product) => product.title !== action.product.title)
        };
      }
      case 'add': {
        return {
          ...state,
          products: [...state.products, action.product]
        };
      }
      default: {
        throw new Error(`Unhandled action type: ${action.type}`);
      }
    }
  }
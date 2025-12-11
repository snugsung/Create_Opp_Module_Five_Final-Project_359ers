import { api } from '../../utils/api'; 
import { logNetworkError } from '../../utils/errorLogger'; 

/**
 *
 * @name makePayment
 * @description sends a purchase request
 * @param {*} cartContents items to purchase
 * @returns payment confirmation response
 */
export default async function makePurchase(products, deliveryAddress, billingAddress, creditCard) {
  try {
    await api.post('/purchases', {
      products,
      deliveryAddress,
      billingAddress,
      creditCard
    });
  } catch (error) {
    logNetworkError(error, 'makePurchase');
    throw error; 
  }
}
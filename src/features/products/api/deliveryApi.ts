import { httpClient } from '../../../shared/api/httpClient';
import { DeliveryEstimate } from '../types/delivery';

export const getDeliveryEstimate = (
  postcode: string,
  productId: string
): Promise<DeliveryEstimate> => {
  return httpClient.get<DeliveryEstimate>(
    `/delivery/estimate?postcode=${postcode}&productId=${productId}`
  );
};
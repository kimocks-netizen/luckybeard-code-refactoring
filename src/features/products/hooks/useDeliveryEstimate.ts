import { useEffect, useState } from 'react';
import { DeliveryEstimate } from '../types/delivery';
import { getDeliveryEstimate } from '../api/deliveryApi';

export const useDeliveryEstimate = (
  postcode: string,
  productId: string
) => {

  const [delivery,
    setDelivery] =
    useState<DeliveryEstimate | null>(null);

  const [message,
    setMessage] =
    useState('');

  useEffect(() => {

    if (!postcode) {
      setMessage('');
      return;
    }

    getDeliveryEstimate(
      postcode,
      productId
    )
      .then((data) => {

        setDelivery(data);

        setMessage(
          `Delivery available in ${data.days} days`
        );

      })
      .catch(() => {

        setMessage(
          'Could not check delivery right now'
        );

      });

  }, [postcode, productId]);

  return {
    delivery,
    message
  };
};
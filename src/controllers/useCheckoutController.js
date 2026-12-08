import { useState } from 'react';
import { useCartContext } from '../context/CartContext';
import { submitCheckoutOrder } from '../services/authService';
import { BRAND_NAME } from '../models/brand';
import { formatPrice } from '../models/productModel';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
  cardLastFour: '',
};

export function useCheckoutController() {
  const { items, subtotal, clearCart } = useCartContext();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const shippingCost = items.length === 0 || subtotal >= 300 ? 0 : 18;
  const total = subtotal + shippingCost;

  const handleFieldChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const submitOrder = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your bag is empty.');
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.postalCode.trim()
    ) {
      setError('Please complete all required shipping fields.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCheckoutOrder({
        shipping: formData,
        items,
        total,
      });
      setConfirmation(result);
      clearCart();
    } catch (err) {
      setError(err.message || 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    brandName: BRAND_NAME,
    items,
    subtotal,
    shippingCost,
    total,
    formData,
    handleFieldChange,
    submitOrder,
    submitting,
    error,
    confirmation,
    formatPrice,
  };
}
